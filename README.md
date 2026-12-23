# FormBridge AI

FormBridge AI explains application forms in simple English and Telugu. Upload a PDF to get a bilingual guide to its purpose, fields, explicitly listed documents, filling steps, and the status of required answers visible in the document.

## Features

- Accepts PDF files up to 10 MB and 50 pages. PDFs and extracted text are processed for the request only; the app does not save them to project storage.
- Extracts selectable PDF text locally. For scanned pages containing images, PyMuPDF runs Tesseract OCR locally before the extracted text is sent anywhere.
- Compares each required field with page text and fillable PDF-widget values, then classifies it as **completed**, **missing**, or **unclear**. Optional fields are shown separately in the field guide. A field is called missing only when the document clearly shows it is blank; uncertain cases are not guessed.
- Shows a responsive English/Telugu dashboard, upload and analysis progress, file details, and a downloadable text guide.
- Sends extracted text to OpenAI only after the user checks the consent box. The OpenAI API key stays on the server and is never placed in browser JavaScript.
- Does not generate personal answers or invent supporting-document requirements.

Field status is AI-assisted and depends on the PDF's clarity, layout, and OCR quality. Check important information with the organization that issued the form. OpenAI receives the extracted text after consent; review the provider's data policies before uploading sensitive documents.

## Windows PowerShell setup

Open PowerShell in this project folder:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

In `.env`, set `OPENAI_API_KEY` to your own key. The default OCR settings request both English and Telugu (`OCR_LANGUAGES=eng+tel`).

### Install Tesseract for scanned PDFs

OCR needs the separate Tesseract program; installing Python requirements alone does not install it.

1. Install the current Windows build using the [Tesseract for Windows instructions](https://github.com/stweil/tesseract/wiki).
2. During installation, include the English and Telugu language data (`eng` and `tel`). If the installer is in a custom location, set `TESSDATA_PREFIX` in `.env` to its `tessdata` directory, for example:

   ```dotenv
   TESSDATA_PREFIX='C:\Program Files\Tesseract-OCR\tessdata'
   ```

3. If Tesseract was not added to PATH, add its install directory for this PowerShell session and verify it:

   ```powershell
   $env:Path = "C:\Program Files\Tesseract-OCR;$env:Path"
   tesseract --version
   ```

4. Set `OCR_LANGUAGES=eng` if only English training data is installed, or keep `OCR_LANGUAGES=eng+tel` when both are available. Restart the Flask app after changing `.env` or PATH.

`OCR_DPI` controls scan resolution and must be between 100 and 300; the default is 200. Text-based PDFs do not require Tesseract.

## Start the app

From the activated environment:

```powershell
python app.py
```

Open <http://127.0.0.1:5000>. To leave the environment, run `deactivate`.

## Run the tests

With the virtual environment activated:

```powershell
python -m unittest discover -s tests -v
```

Tests generate PDFs and mock the OpenAI/OCR boundaries. They do not need a real API key, Tesseract installation, or network access. The running application uses the actual configured OpenAI API; it has no mock-response mode.

## తెలుగు వివరణ

FormBridge AI PDF దరఖాస్తు ఫారమ్‌లను సరళమైన తెలుగు, ఆంగ్లంలో వివరిస్తుంది. ఫారమ్‌లోని తప్పనిసరి వివరాలను పరిశీలించి, సమాధానం స్పష్టంగా ఉన్నప్పుడు **పూర్తయింది**, ఖాళీగా ఉన్నట్లు కనిపించినప్పుడు **లేదు**, లేదా నిర్ధారించలేనప్పుడు **స్పష్టత లేదు** అని చూపిస్తుంది. ఐచ్ఛిక వివరాలు ఫీల్డ్ మార్గదర్శినిలో కనిపిస్తాయి. సందేహం ఉన్నప్పుడు యాప్ ఊహించి “లేదు” అని చెప్పదు.

- స్కాన్ చేసిన PDF పేజీలను చదవడానికి Tesseract OCRను Windowsలో విడిగా ఇన్‌స్టాల్ చేయాలి. `eng` మరియు `tel` భాషా డేటాను ఎంచుకుని, `.env`లో `OCR_LANGUAGES=eng+tel` ఉంచండి.
- `.env`లో మీ `OPENAI_API_KEY` నమోదు చేయండి. API కీ బ్రౌజర్‌లో చూపబడదు.
- మీ అంగీకారం ఇచ్చిన తర్వాతే తీసిన ఫారమ్ వచనం OpenAIకి పంపబడుతుంది. యాప్ PDFను ప్రాజెక్ట్ ఫైళ్లలో భద్రపరచదు.
- AI గుర్తించిన తప్పనిసరి వివరాలను అధికారిక ఫారమ్‌తో సరిచూడండి. మీ వ్యక్తిగత సమాధానాలను యాప్ కల్పించదు.

PowerShellలో పైన తెలిపిన సెటప్ పూర్తి చేసిన తర్వాత `python app.py` నడిపి <http://127.0.0.1:5000> తెరవండి. పరీక్షల కోసం `python -m unittest discover -s tests -v` నడపండి.
