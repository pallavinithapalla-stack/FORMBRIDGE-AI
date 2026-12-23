import io
import json
import os
import unittest
from unittest.mock import patch

import pymupdf

from app import ANALYSIS_SCHEMA, create_app


def make_pdf(text):
    document = pymupdf.open()
    page = document.new_page()
    if text:
        page.insert_text((72, 72), text)
    pdf_bytes = document.tobytes()
    document.close()
    return pdf_bytes


def make_scanned_pdf(include_native_text=False):
    source = pymupdf.open()
    source_page = source.new_page()
    source_page.insert_text((72, 72), "Applicant name: sample")
    page_image = source_page.get_pixmap().tobytes("png")
    source.close()

    document = pymupdf.open()
    page = document.new_page()
    page.insert_image(page.rect, stream=page_image)
    if include_native_text:
        page.insert_text((72, 36), "Page 1")
    pdf_bytes = document.tobytes()
    document.close()
    return pdf_bytes


def make_widget_pdf():
    document = pymupdf.open()
    page = document.new_page()
    for label, value, top in (
        ("Student name", "private-answer-4821", 72),
        ("Date of birth", "", 120),
    ):
        widget = pymupdf.Widget()
        widget.field_name = label
        widget.field_label = label
        widget.field_type = pymupdf.PDF_WIDGET_TYPE_TEXT
        widget.rect = pymupdf.Rect(72, top, 300, top + 24)
        widget.field_value = value
        page.add_widget(widget)
    pdf_bytes = document.tobytes()
    document.close()
    return pdf_bytes


def sample_analysis():
    return {
        "title": "Student application",
        "purpose_en": "Apply for student support.",
        "purpose_te": "విద్యార్థి సహాయం కోసం దరఖాస్తు చేయండి.",
        "summary_en": "Complete the form and submit it.",
        "summary_te": "ఫారమ్‌ను పూరించి సమర్పించండి.",
        "fields": [
            {
                "name": "Student name",
                "required": True,
                "status": "completed",
                "explanation_en": "Write your name.",
                "explanation_te": "మీ పేరును రాయండి.",
                "status_reason_en": "A clear answer appears in the form.",
                "status_reason_te": "ఫారమ్‌లో స్పష్టమైన సమాధానం కనిపిస్తోంది.",
                "suggestion_en": "",
                "suggestion_te": "",
            },
            {
                "name": "Date of birth",
                "required": True,
                "status": "missing",
                "explanation_en": "Enter your date of birth.",
                "explanation_te": "మీ పుట్టిన తేదీని నమోదు చేయండి.",
                "status_reason_en": "This required field appears blank.",
                "status_reason_te": "ఈ తప్పనిసరి వివరానికి సమాధానం ఖాళీగా కనిపిస్తోంది.",
                "suggestion_en": "Enter your date of birth.",
                "suggestion_te": "మీ పుట్టిన తేదీని నమోదు చేయండి.",
            },
            {
                "name": "Address",
                "required": True,
                "status": "unclear",
                "explanation_en": "Enter your address.",
                "explanation_te": "మీ చిరునామాను నమోదు చేయండి.",
                "status_reason_en": "The answer could not be verified reliably.",
                "status_reason_te": "సమాధానాన్ని నమ్మకంగా నిర్ధారించలేకపోయాము.",
                "suggestion_en": "",
                "suggestion_te": "",
            },
            {
                "name": "Phone number",
                "required": False,
                "status": "optional",
                "explanation_en": "Provide a phone number if requested.",
                "explanation_te": "అడిగితే ఫోన్ నంబర్ ఇవ్వండి.",
                "status_reason_en": "",
                "status_reason_te": "",
                "suggestion_en": "",
                "suggestion_te": "",
            }
        ],
        "documents": [],
        "steps": [],
        "warnings": [],
    }


class FormAnalysisTests(unittest.TestCase):
    def setUp(self):
        self.app = create_app({"TESTING": True})
        self.client = self.app.test_client()

    def test_requires_consent_before_reading_upload(self):
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key"}), patch(
            "app.OpenAI"
        ) as openai:
            response = self.client.post(
                "/api/analyze",
                data={"file": (io.BytesIO(make_pdf("Student name")), "form.pdf")},
            )
        self.assertEqual(response.status_code, 400)
        self.assertIn("consent", response.json["error"].lower())
        openai.assert_not_called()

    def test_requires_api_key(self):
        with patch.dict(os.environ, {}, clear=True):
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (io.BytesIO(make_pdf("Student name")), "form.pdf"),
                },
            )
        self.assertEqual(response.status_code, 503)
        self.assertIn("OPENAI_API_KEY", response.json["error"])

    def test_rejects_non_pdf_and_scanned_pdf(self):
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key"}):
            wrong_extension = self.client.post(
                "/api/analyze",
                data={"consent": "yes", "file": (io.BytesIO(make_pdf("Form")), "form.txt")},
            )
            invalid = self.client.post(
                "/api/analyze",
                data={"consent": "yes", "file": (io.BytesIO(b"not a pdf"), "form.pdf")},
            )
            scanned = self.client.post(
                "/api/analyze",
                data={"consent": "yes", "file": (io.BytesIO(make_pdf("")), "scan.pdf")},
            )
        self.assertEqual(wrong_extension.status_code, 400)
        self.assertEqual(invalid.status_code, 400)
        self.assertEqual(scanned.status_code, 422)

    def test_rejects_uploads_over_the_file_size_limit(self):
        response = self.client.post(
            "/api/analyze",
            data={
                "consent": "yes",
                "file": (
                    io.BytesIO(b"x" * (10 * 1024 * 1024 + 1)),
                    "large-form.pdf",
                ),
            },
        )
        self.assertEqual(response.status_code, 413)

    def test_scanned_pdf_uses_ocr_and_reports_ocr_page_count(self):
        response_mock = type("Response", (), {"output_text": json.dumps(sample_analysis())})()
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key", "OCR_LANGUAGES": "eng"}), patch(
            "app.OpenAI"
        ) as openai, patch(
            "app.pymupdf.Page.get_textpage_ocr", return_value=object()
        ) as ocr, patch(
            "app.pymupdf.Page.get_text", side_effect=["", "Student name: sample"]
        ):
            client = openai.return_value
            client.responses.create.return_value = response_mock
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "language": "both",
                    "file": (io.BytesIO(make_scanned_pdf()), "scanned-form.pdf"),
                },
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json["document"]["ocr_pages"], 1)
        self.assertEqual(ocr.call_args.kwargs["language"], "eng")
        self.assertIn("Student name: sample", client.responses.create.call_args.kwargs["input"])

    def test_scanned_page_with_small_text_layer_still_uses_ocr(self):
        response_mock = type("Response", (), {"output_text": json.dumps(sample_analysis())})()
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key", "OCR_LANGUAGES": "eng"}), patch(
            "app.OpenAI"
        ) as openai, patch(
            "app.pymupdf.Page.get_textpage_ocr", return_value=object()
        ) as ocr, patch(
            "app.pymupdf.Page.get_text", side_effect=["Page 1", "Applicant name: sample"]
        ):
            client = openai.return_value
            client.responses.create.return_value = response_mock
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (
                        io.BytesIO(make_scanned_pdf(include_native_text=True)),
                        "partially-readable-scan.pdf",
                    ),
                },
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json["document"]["ocr_pages"], 1)
        ocr.assert_called_once()
        self.assertIn("Applicant name: sample", client.responses.create.call_args.kwargs["input"])

    def test_extracts_fillable_pdf_widget_values_without_returning_answers(self):
        response_mock = type("Response", (), {"output_text": json.dumps(sample_analysis())})()
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key"}), patch(
            "app.OpenAI"
        ) as openai:
            client = openai.return_value
            client.responses.create.return_value = response_mock
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (io.BytesIO(make_widget_pdf()), "fillable-form.pdf"),
                },
            )

        self.assertEqual(response.status_code, 200)
        request = client.responses.create.call_args.kwargs
        self.assertIn("Student name: private-answer-4821", request["input"])
        self.assertIn("Date of birth: [blank]", request["input"])
        self.assertNotIn("private-answer-4821", response.get_data(as_text=True))

    def test_scanned_pdf_reports_missing_tesseract(self):
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key", "OCR_LANGUAGES": "eng"}), patch(
            "app.OpenAI"
        ) as openai, patch(
            "app.pymupdf.Page.get_textpage_ocr",
            side_effect=RuntimeError("No tessdata specified and Tesseract is not installed"),
        ):
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (io.BytesIO(make_scanned_pdf()), "scanned-form.pdf"),
                },
            )

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json["code"], "ocr_unavailable")
        self.assertIn("Install Tesseract", response.json["error"])
        openai.assert_not_called()

    def test_scanned_pdf_rejects_invalid_ocr_resolution(self):
        with patch.dict(
            os.environ,
            {"OPENAI_API_KEY": "test-key", "OCR_LANGUAGES": "eng", "OCR_DPI": "350"},
        ), patch("app.OpenAI") as openai, patch(
            "app.pymupdf.Page.get_textpage_ocr"
        ) as ocr:
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (io.BytesIO(make_scanned_pdf()), "scanned-form.pdf"),
                },
            )

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json["code"], "ocr_unavailable")
        ocr.assert_not_called()
        openai.assert_not_called()

    def test_rejects_invalid_language_preference(self):
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key"}):
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "language": "xx",
                    "file": (io.BytesIO(make_pdf("Student name")), "form.pdf"),
                },
            )
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json["code"], "invalid_language")

    def test_analysis_schema_requires_every_field_status(self):
        self.assertEqual(set(ANALYSIS_SCHEMA["properties"]), set(ANALYSIS_SCHEMA["required"]))
        field_schema = ANALYSIS_SCHEMA["properties"]["fields"]["items"]
        self.assertEqual(set(field_schema["properties"]), set(field_schema["required"]))
        self.assertEqual(
            field_schema["properties"]["status"]["enum"],
            ["completed", "missing", "unclear", "optional"],
        )

    def test_returns_bilingual_analysis_without_saving_pdf(self):
        result = sample_analysis()
        response_mock = type("Response", (), {"output_text": json.dumps(result)})()
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key"}), patch(
            "app.OpenAI"
        ) as openai:
            client = openai.return_value
            client.responses.create.return_value = response_mock
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (io.BytesIO(make_pdf("Student name")), "student-form.pdf"),
                },
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json["analysis"], result)
        self.assertEqual(response.json["document"]["name"], "student-form.pdf")
        self.assertEqual(response.json["document"]["pages"], 1)
        self.assertEqual(response.json["document"]["ocr_pages"], 0)
        self.assertFalse(response.json["text_truncated"])
        request = client.responses.create.call_args.kwargs
        self.assertIn("Student name", request["input"])
        self.assertIn("Compare required fields", request["input"])
        self.assertEqual(
            [field["status"] for field in response.json["analysis"]["fields"]],
            ["completed", "missing", "unclear", "optional"],
        )
        self.assertEqual(request["text"]["format"]["schema"], ANALYSIS_SCHEMA)

    def test_rejects_ai_results_missing_telugu_explanations(self):
        result = sample_analysis()
        result["purpose_te"] = ""
        response_mock = type("Response", (), {"output_text": json.dumps(result)})()
        with patch.dict(os.environ, {"OPENAI_API_KEY": "test-key"}), patch(
            "app.OpenAI"
        ) as openai:
            openai.return_value.responses.create.return_value = response_mock
            response = self.client.post(
                "/api/analyze",
                data={
                    "consent": "yes",
                    "file": (io.BytesIO(make_pdf("Student name")), "student-form.pdf"),
                },
            )

        self.assertEqual(response.status_code, 502)
        self.assertEqual(response.json["code"], "invalid_ai_response")


if __name__ == "__main__":
    unittest.main()
