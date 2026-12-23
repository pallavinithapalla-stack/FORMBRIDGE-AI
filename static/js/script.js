const translations = {
  en: {
    navWorkspace: "Workspace", navHow: "How it works", privacyLabel: "Private by design",
    languageLabel: "Display language", eyebrow: "YOUR PERSONAL FORM GUIDE",
    heroTitle: "Paperwork shouldn't<br>stand in your way.",
    heroIntro: "Make sense of applications, one clear step at a time. Upload a form and get helpful guidance in the language you’re most comfortable with.",
    pointOne: "Understand every field", pointTwo: "Know what to prepare",
    uploadTitle: "Start with your form", uploadSubtitle: "Upload a PDF application to get a clear, helpful breakdown.",
    dropTitle: "Drop your PDF here", dropOr: 'or <span class="browse-link">browse files</span>', dropLimit: "PDF only · Up to 10 MB",
    consentText: "I agree to send the text extracted from this form to OpenAI for analysis.",
    privacyNote: "Your PDF is processed for this request and isn’t saved by this app. Form text is shared only after you agree.",
    analyzeButton: "Understand my form", trustTitle: "Your documents stay yours.",
    trustBody: "Files are read temporarily to prepare your explanation. We never save or keep your uploaded PDF.",
    trustPointOne: "You decide when to share text", trustPointTwo: "No personal answers are invented",
    tipTitle: "A little tip", tipBody: "Clear, upright scans work best. Scanned PDFs need Tesseract OCR installed.",
    resultsEyebrow: "YOUR FORM, MADE CLEARER", resultsTitle: "A guide to your application",
    downloadButton: "Download guide", truncation: "This form is longer than the analysis limit. The guide is based on the first 18,000 characters.",
    overviewLabel: "AT A GLANCE", purposeLabel: "WHAT THIS FORM IS FOR", summaryLabel: "IN SIMPLE TERMS",
    fieldsLabel: "FIELD-BY-FIELD GUIDE", documentsLabel: "DOCUMENTS TO PREPARE",
    completedLabel: "COMPLETED", completedDescription: "Required fields with a clear answer in this PDF.",
    missingLabel: "MISSING", missingDescription: "Required fields this PDF clearly shows as blank.",
    unclearLabel: "UNCLEAR", unclearDescription: "Answers that could not be verified reliably.",
    noRequiredFields: "No required fields were identified.",
    noCompletedFields: "No required fields are clearly completed.",
    noMissingFields: "No required fields are clearly blank.",
    noUnclearFields: "No required fields need clarification.",
    fieldStatus: { completed: "Completed", missing: "Missing", unclear: "Unclear", optional: "Optional" },
    completedReason: "A clear answer appears in the form.",
    missingReason: "This required field appears blank.",
    unclearReason: "The answer could not be verified reliably.",
    missingSuggestion: "Prepare an answer for this required field.",
    stepsLabel: "YOUR STEP-BY-STEP GUIDE", warningsLabel: "IMPORTANT TO REMEMBER",
    disclaimer: "This guide is an aid to understanding, not official advice. Always follow the instructions from the form's issuing organization.",
    howEyebrow: "A SIMPLER WAY FORWARD", howTitle: "Three steps to feeling ready.",
    howOneTitle: "Choose your form", howOneBody: "Upload a PDF application from a school, government office, or institution.",
    howTwoTitle: "Get a clear explanation", howTwoBody: "See each field, required documents, and the details you'll need to prepare.",
    howThreeTitle: "Move forward with confidence", howThreeBody: "Follow practical next steps in simple English or Telugu, at your own pace.",
    footerTagline: "A little more clarity. A lot more confidence.",
    footerNote: "Built to make important paperwork easier for everyone.",
    required: "Required", optional: "Optional", noFields: "No fields were identified in this form.",
    noDocuments: "No supporting documents are explicitly listed in the form.",
    noMissing: "No required answers to prepare were identified.",
    noSteps: "No clear filling steps were identified. Follow the form's official instructions.",
    noWarnings: "No additional cautions were identified.", documentCount: "documents",
    fieldCount: "fields", stepCount: "steps", pages: "pages", ocrPages: "OCR pages",
    analyzing: "Reading and understanding your form…", uploadProgress: "Uploading PDF",
    uploadStep: "Upload PDF", analysisStep: "Extract text and check required fields",
    guideStep: "Prepare your bilingual guide", processingDetails: "Reading your PDF, running OCR if needed, and checking required fields…",
    completeDetails: "Your guide is ready.",
    selectPdf: "Please choose a PDF file.", fileTooLarge: "This PDF is larger than the 10 MB limit.",
    invalidPdf: "Choose a file with the .pdf extension.", agreeFirst: "Please agree before asking the AI to analyze your form.",
    selected: "Selected", removeFile: "Remove PDF", titleFallback: "Application form",
    purpose: "Purpose", summary: "Overview", field: "Field", documents: "Documents to prepare",
    answers: "Answers to prepare", steps: "Filling steps", warnings: "Important notes",
    truncationDownload: "Note: Only the first 18,000 characters were analyzed.",
    errors: {
      consent_required: "Please agree before sending the form text for AI analysis.",
      file_required: "Choose a PDF form to continue.",
      invalid_filename: "Choose a file with the .pdf extension.",
      api_key_missing: "AI analysis is not configured. Add OPENAI_API_KEY to .env and restart the app.",
      file_too_large: "This PDF is larger than the 10 MB limit.",
      invalid_pdf: "We couldn't read this PDF. Check that it is a valid, readable PDF.",
      too_many_pages: "This PDF is longer than the 50-page processing limit.",
      ocr_unavailable: "OCR isn't ready. Install Tesseract and the selected language data, then restart the app.",
      no_text: "No readable text was found. Check that the scan contains page images and Tesseract is installed.",
      invalid_language: "Choose English, Telugu, or both.",
      rate_limited: "The AI service is busy. Please wait a moment and try again.",
      api_connection: "Couldn't reach the AI service. Check your internet connection and try again.",
      api_authentication: "The OpenAI API key was rejected. Check OPENAI_API_KEY in .env.",
      api_error: "AI analysis failed. Please try again later.",
      invalid_ai_response: "The AI returned an unreadable or incomplete analysis. Please try again.",
      internal_error: "Something unexpected went wrong. Please try again.",
      upload_failed: "The upload failed. Check your connection and try again.",
      upload_timeout: "Analysis took too long. Please try again with a smaller PDF.",
    },
  },
  te: {
    navWorkspace: "పని ప్రదేశం", navHow: "ఇది ఎలా పనిచేస్తుంది", privacyLabel: "మీ గోప్యతకు ప్రాధాన్యం",
    languageLabel: "ప్రదర్శన భాష", eyebrow: "మీ వ్యక్తిగత ఫారమ్ సహాయకుడు",
    heroTitle: "ఫారమ్‌లు మీకు<br>అడ్డంకి కాకూడదు.",
    heroIntro: "దరఖాస్తులను ఒక్కో స్పష్టమైన దశగా అర్థం చేసుకోండి. ఫారమ్‌ను అప్‌లోడ్ చేసి, మీకు సౌకర్యమైన భాషలో సహాయం పొందండి.",
    pointOne: "ప్రతి వివరాన్ని అర్థం చేసుకోండి", pointTwo: "ఏమి సిద్ధం చేయాలో తెలుసుకోండి",
    uploadTitle: "మీ ఫారమ్‌తో ప్రారంభించండి", uploadSubtitle: "స్పష్టమైన వివరణ కోసం PDF దరఖాస్తును అప్‌లోడ్ చేయండి.",
    dropTitle: "మీ PDFను ఇక్కడ వదలండి", dropOr: 'లేదా <span class="browse-link">ఫైల్ ఎంచుకోండి</span>', dropLimit: "PDF మాత్రమే · 10 MB వరకు",
    consentText: "విశ్లేషణ కోసం ఈ ఫారమ్ నుంచి తీసిన వచనాన్ని OpenAIకి పంపడానికి నేను అంగీకరిస్తున్నాను.",
    privacyNote: "ఈ అభ్యర్థన కోసం మాత్రమే మీ PDF చదవబడుతుంది; యాప్ దాన్ని భద్రపరచదు. మీ అంగీకారం తర్వాతే వచనం పంపబడుతుంది.",
    analyzeButton: "నా ఫారమ్‌ను అర్థం చేసుకోండి", trustTitle: "మీ పత్రాలు మీవే.",
    trustBody: "వివరణ సిద్ధం చేయడానికి ఫైల్ తాత్కాలికంగా చదవబడుతుంది. మీ PDFను మేము భద్రపరచము.",
    trustPointOne: "వచనాన్ని ఎప్పుడు పంచుకోవాలో మీరే నిర్ణయించండి", trustPointTwo: "వ్యక్తిగత సమాధానాలు కల్పించబడవు",
    tipTitle: "చిన్న సూచన", tipBody: "స్పష్టంగా, నిటారుగా ఉన్న స్కాన్‌లు మెరుగైన ఫలితాలిస్తాయి. స్కాన్ చేసిన PDFలకు Tesseract OCR అవసరం.",
    resultsEyebrow: "మీ ఫారమ్ — మరింత స్పష్టంగా", resultsTitle: "మీ దరఖాస్తుకు మార్గదర్శిని",
    downloadButton: "మార్గదర్శిని డౌన్‌లోడ్ చేయండి", truncation: "ఈ ఫారమ్ విశ్లేషణ పరిమితిని మించింది. మొదటి 18,000 అక్షరాల ఆధారంగా మార్గదర్శిని రూపొందించబడింది.",
    overviewLabel: "ఒక చూపులో", purposeLabel: "ఈ ఫారమ్ దేని కోసం", summaryLabel: "సరళంగా చెప్పాలంటే",
    fieldsLabel: "ప్రతి ఫీల్డ్‌కు వివరణ", documentsLabel: "సిద్ధం చేసుకోవాల్సిన పత్రాలు",
    completedLabel: "పూర్తయ్యాయి", completedDescription: "ఈ PDFలో స్పష్టమైన సమాధానం ఉన్న తప్పనిసరి వివరాలు.",
    missingLabel: "లేనివి", missingDescription: "ఈ PDFలో ఖాళీగా ఉన్నట్లు స్పష్టంగా కనిపించే తప్పనిసరి వివరాలు.",
    unclearLabel: "స్పష్టత లేనివి", unclearDescription: "సమాధానాన్ని నమ్మకంగా నిర్ధారించలేని వివరాలు.",
    noRequiredFields: "తప్పనిసరి వివరాలు గుర్తించబడలేదు.",
    noCompletedFields: "స్పష్టంగా పూర్తయిన తప్పనిసరి వివరాలు లేవు.",
    noMissingFields: "స్పష్టంగా ఖాళీగా ఉన్న తప్పనిసరి వివరాలు లేవు.",
    noUnclearFields: "స్పష్టత అవసరమైన తప్పనిసరి వివరాలు లేవు.",
    fieldStatus: { completed: "పూర్తయింది", missing: "లేదు", unclear: "స్పష్టత లేదు", optional: "ఐచ్ఛికం" },
    completedReason: "ఫారమ్‌లో స్పష్టమైన సమాధానం కనిపిస్తోంది.",
    missingReason: "ఈ తప్పనిసరి వివరానికి సమాధానం ఖాళీగా కనిపిస్తోంది.",
    unclearReason: "సమాధానాన్ని నమ్మకంగా నిర్ధారించలేకపోయాము.",
    missingSuggestion: "ఈ తప్పనిసరి వివరానికి సమాధానం సిద్ధం చేసుకోండి.",
    stepsLabel: "దశలవారీ మార్గదర్శిని", warningsLabel: "ముఖ్యంగా గుర్తుంచుకోండి",
    disclaimer: "ఈ మార్గదర్శిని అర్థం చేసుకోవడానికి మాత్రమే; అధికారిక సలహా కాదు. ఫారమ్ ఇచ్చిన సంస్థ సూచనలను తప్పక అనుసరించండి.",
    howEyebrow: "ముందుకు సాగడానికి సులభమైన మార్గం", howTitle: "సిద్ధంగా ఉండటానికి మూడు దశలు.",
    howOneTitle: "మీ ఫారమ్ ఎంచుకోండి", howOneBody: "పాఠశాల, ప్రభుత్వ కార్యాలయం లేదా సంస్థకు చెందిన PDF దరఖాస్తును అప్‌లోడ్ చేయండి.",
    howTwoTitle: "స్పష్టమైన వివరణ పొందండి", howTwoBody: "ప్రతి ఫీల్డ్, అవసరమైన పత్రాలు, మీరు సిద్ధం చేసుకోవాల్సిన వివరాలను తెలుసుకోండి.",
    howThreeTitle: "ఆత్మవిశ్వాసంతో ముందుకు సాగండి", howThreeBody: "సరళమైన తెలుగు లేదా ఆంగ్లంలో తదుపరి సూచనలను మీ వేగంతో అనుసరించండి.",
    footerTagline: "మరింత స్పష్టత. మరింత ఆత్మవిశ్వాసం.",
    footerNote: "ముఖ్యమైన పత్రాల పనిని అందరికీ సులభం చేయడానికి రూపొందించబడింది.",
    required: "తప్పనిసరి", optional: "ఐచ్ఛికం", noFields: "ఈ ఫారమ్‌లో ఫీల్డ్‌లు గుర్తించబడలేదు.",
    noDocuments: "ఫారమ్‌లో అవసరమైన సహాయక పత్రాలు స్పష్టంగా పేర్కొనబడలేదు.",
    noMissing: "సిద్ధం చేసుకోవాల్సిన తప్పనిసరి సమాధానాలు గుర్తించబడలేదు.",
    noSteps: "స్పష్టమైన దశలు గుర్తించబడలేదు. ఫారమ్‌లోని అధికారిక సూచనలను అనుసరించండి.",
    noWarnings: "అదనపు హెచ్చరికలు గుర్తించబడలేదు.", documentCount: "పత్రాలు",
    fieldCount: "వివరాలు", stepCount: "దశలు", pages: "పేజీలు", ocrPages: "OCR పేజీలు",
    analyzing: "మీ ఫారమ్‌ను చదివి అర్థం చేసుకుంటోంది…", uploadProgress: "PDF అప్‌లోడ్ అవుతోంది",
    uploadStep: "PDF అప్‌లోడ్", analysisStep: "వచనం తీసి తప్పనిసరి వివరాలను పరిశీలించడం",
    guideStep: "తెలుగు, ఆంగ్ల మార్గదర్శిని సిద్ధం చేయడం", processingDetails: "మీ PDFను చదివి, అవసరమైతే OCR చేసి, తప్పనిసరి వివరాలను పరిశీలిస్తోంది…",
    completeDetails: "మీ మార్గదర్శిని సిద్ధంగా ఉంది.",
    selectPdf: "దయచేసి PDF ఫైల్‌ను ఎంచుకోండి.", fileTooLarge: "ఈ PDF 10 MB పరిమితిని మించింది.",
    invalidPdf: ".pdf ఫైల్‌ను ఎంచుకోండి.", agreeFirst: "విశ్లేషణకు ముందు మీ అంగీకారం ఇవ్వండి.",
    selected: "ఎంచుకున్నది", removeFile: "PDF తొలగించండి", titleFallback: "దరఖాస్తు ఫారమ్",
    purpose: "ఉద్దేశం", summary: "సారాంశం", field: "ఫీల్డ్", documents: "సిద్ధం చేసుకోవాల్సిన పత్రాలు",
    answers: "సిద్ధం చేసుకోవాల్సిన సమాధానాలు", steps: "పూరించే దశలు", warnings: "ముఖ్యమైన గమనికలు",
    truncationDownload: "గమనిక: మొదటి 18,000 అక్షరాలు మాత్రమే విశ్లేషించబడ్డాయి.",
    errors: {
      consent_required: "ఫారమ్ వచనాన్ని AIకి పంపే ముందు మీ అంగీకారం ఇవ్వండి.",
      file_required: "కొనసాగించడానికి PDF ఫారమ్‌ను ఎంచుకోండి.",
      invalid_filename: ".pdf ఫైల్‌ను ఎంచుకోండి.",
      api_key_missing: "AI విశ్లేషణ ఏర్పాటు కాలేదు. .envలో OPENAI_API_KEY జోడించి యాప్‌ను మళ్లీ ప్రారంభించండి.",
      file_too_large: "ఈ PDF 10 MB పరిమితిని మించింది.",
      invalid_pdf: "ఈ PDFను చదవలేకపోయాము. చెల్లుబాటు అయ్యే PDFను ఎంచుకోండి.",
      too_many_pages: "ఈ PDF 50 పేజీల పరిమితిని మించింది.",
      ocr_unavailable: "OCR సిద్ధంగా లేదు. Tesseract మరియు అవసరమైన భాషా డేటాను ఇన్‌స్టాల్ చేసి యాప్‌ను మళ్లీ ప్రారంభించండి.",
      no_text: "చదవగలిగే వచనం కనిపించలేదు. స్కాన్‌లో పేజీ చిత్రాలు, Tesseract ఉన్నాయో తనిఖీ చేయండి.",
      invalid_language: "తెలుగు, ఆంగ్లం లేదా రెండింటినీ ఎంచుకోండి.",
      rate_limited: "AI సేవ ప్రస్తుతం బిజీగా ఉంది. కొద్దిసేపటి తర్వాత ప్రయత్నించండి.",
      api_connection: "AI సేవను చేరుకోలేకపోయాము. ఇంటర్నెట్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
      api_authentication: "OpenAI API కీ తిరస్కరించబడింది. .envలో OPENAI_API_KEY తనిఖీ చేయండి.",
      api_error: "AI విశ్లేషణ విఫలమైంది. తర్వాత మళ్లీ ప్రయత్నించండి.",
      invalid_ai_response: "AI నుంచి అసంపూర్ణ విశ్లేషణ వచ్చింది. మళ్లీ ప్రయత్నించండి.",
      internal_error: "అనుకోని సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి.",
      upload_failed: "అప్‌లోడ్ విఫలమైంది. ఇంటర్నెట్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
      upload_timeout: "విశ్లేషణకు ఎక్కువ సమయం పట్టింది. చిన్న PDFతో మళ్లీ ప్రయత్నించండి.",
    },
  },
};

const elements = {
  language: document.querySelector("#language"),
  dropzone: document.querySelector("#dropzone"),
  input: document.querySelector("#file-input"),
  card: document.querySelector("#file-card"),
  name: document.querySelector("#file-name"),
  details: document.querySelector("#file-details"),
  consent: document.querySelector("#consent"),
  analyze: document.querySelector("#analyze-button"),
  remove: document.querySelector("#remove-file"),
  error: document.querySelector("#error-message"),
  progress: document.querySelector("#analysis-progress"),
  progressTitle: document.querySelector("#progress-title"),
  progressDetail: document.querySelector("#progress-detail"),
  progressTrack: document.querySelector("#progress-track"),
  progressFill: document.querySelector("#progress-fill"),
  results: document.querySelector("#results"),
  download: document.querySelector("#download-button"),
};
let selectedFile = null;
let currentAnalysis = null;
let currentDocument = null;
let textWasTruncated = false;
let busy = false;
let activeLanguage = "en";
let progressPhase = "idle";
let progressPercent = 0;

function uiStrings() {
  return translations[activeLanguage === "te" ? "te" : "en"];
}

function textForLanguage(value) {
  const text = value || "";
  if (activeLanguage === "te") return text.te || text.en || "";
  if (activeLanguage === "both") return [text.en, text.te].filter(Boolean).join(" · ");
  return text.en || text.te || "";
}

function setPageLanguage(language) {
  activeLanguage = language;
  const labels = uiStrings();
  document.documentElement.lang = language === "te" ? "te" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const translation = labels[node.dataset.i18n];
    if (translation) node.innerHTML = translation;
  });
  if (busy) elements.analyze.querySelector("[data-i18n]").textContent = labels.analyzing;
  elements.dropzone.setAttribute("aria-label", language === "te" ? "అప్‌లోడ్ చేయడానికి PDF ఎంచుకోండి" : "Choose a PDF to upload");
  elements.remove.setAttribute("aria-label", labels.removeFile);
  if (selectedFile) updateFileCard();
  if (currentAnalysis) renderAnalysis();
  if (progressPhase !== "idle") updateProgress(progressPhase, progressPercent);
}

function showError(message) {
  elements.error.textContent = message;
  elements.error.hidden = !message;
}

function updateFileCard() {
  elements.name.textContent = selectedFile.name;
  elements.details.textContent = `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · PDF`;
}

function updateAnalyzeButton() {
  elements.analyze.disabled = !selectedFile || !elements.consent.checked || busy;
  elements.remove.disabled = busy;
}

function chooseFile(file) {
  const labels = uiStrings();
  if (busy) return;
  showError("");
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    showError(labels.invalidPdf);
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showError(labels.fileTooLarge);
    return;
  }
  selectedFile = file;
  currentAnalysis = null;
  elements.results.hidden = true;
  elements.card.hidden = false;
  updateFileCard();
  updateAnalyzeButton();
}

function makeElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

function appendEmptyMessage(container, message) {
  container.append(makeElement("p", "empty-message", message));
}

function updateProgress(phase, percent = 0) {
  const labels = uiStrings();
  progressPhase = phase;
  progressPercent = percent;
  elements.progress.hidden = phase === "idle";
  elements.progress.setAttribute("aria-busy", String(phase === "uploading" || phase === "processing"));
  elements.progressFill.classList.toggle("indeterminate", phase === "processing");
  elements.progressFill.style.width = phase === "processing" ? "" : `${percent}%`;
  elements.progressTrack.classList.toggle("determinate", phase === "uploading" || phase === "complete");

  if (phase === "uploading") {
    elements.progressTitle.textContent = labels.uploadProgress;
    elements.progressDetail.textContent = `${percent}%`;
    elements.progressTrack.setAttribute("aria-valuenow", String(percent));
    elements.progressTrack.setAttribute("aria-valuetext", `${labels.uploadProgress}: ${percent}%`);
  } else if (phase === "processing") {
    elements.progressTitle.textContent = labels.analyzing;
    elements.progressDetail.textContent = "";
    elements.progressTrack.removeAttribute("aria-valuenow");
    elements.progressTrack.setAttribute("aria-valuetext", labels.processingDetails);
  } else if (phase === "complete") {
    elements.progressTitle.textContent = labels.completeDetails;
    elements.progressDetail.textContent = "100%";
    elements.progressTrack.setAttribute("aria-valuenow", "100");
    elements.progressTrack.setAttribute("aria-valuetext", labels.completeDetails);
  }

  const stepStates = phase === "uploading"
    ? ["active", "waiting", "waiting"]
    : phase === "processing"
      ? ["complete", "active", "waiting"]
      : phase === "complete"
        ? ["complete", "complete", "complete"]
        : ["waiting", "waiting", "waiting"];
  document.querySelectorAll("[data-progress-step]").forEach((step) => {
    const index = ["upload", "analysis", "guide"].indexOf(step.dataset.progressStep);
    step.dataset.state = stepStates[index];
  });
}

function uploadAndAnalyze(formData) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/analyze");
    xhr.responseType = "json";
    xhr.timeout = 120000;

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && event.total > 0) {
        updateProgress("uploading", Math.min(99, Math.round((event.loaded / event.total) * 100)));
      }
    });
    xhr.upload.addEventListener("load", () => updateProgress("processing"));
    xhr.addEventListener("load", () => {
      const payload = xhr.response && typeof xhr.response === "object" ? xhr.response : {};
      if (xhr.status < 200 || xhr.status >= 300) {
        const message = uiStrings().errors[payload.code] || payload.error || uiStrings().errors.internal_error;
        reject(new Error(message));
        return;
      }
      updateProgress("complete", 100);
      resolve(payload);
    });
    xhr.addEventListener("error", () => reject(new Error(uiStrings().errors.upload_failed)));
    xhr.addEventListener("timeout", () => reject(new Error(uiStrings().errors.upload_timeout)));
    xhr.send(formData);
  });
}

function renderAnalysis() {
  const analysis = currentAnalysis;
  const labels = uiStrings();
  if (!analysis) return;

  document.querySelector("#form-title").textContent = analysis.title || labels.titleFallback;
  document.querySelector("#form-purpose").textContent = textForLanguage({ en: analysis.purpose_en, te: analysis.purpose_te });
  document.querySelector("#form-summary").textContent = textForLanguage({ en: analysis.summary_en, te: analysis.summary_te });
  document.querySelector("#result-file-summary").textContent =
    `${currentDocument.name} · ${currentDocument.pages} ${labels.pages} · ${(currentDocument.size / (1024 * 1024)).toFixed(2)} MB` +
    (currentDocument.ocr_pages ? ` · ${currentDocument.ocr_pages} ${labels.ocrPages}` : "");
  document.querySelector("#truncation-note").hidden = !textWasTruncated;
  document.querySelector("#truncation-note").textContent = labels.truncation;

  const counts = document.querySelector("#result-counts");
  counts.replaceChildren();
  [
    [`${analysis.fields.length}`, labels.fieldCount],
    [`${analysis.documents.length}`, labels.documentCount],
    [`${analysis.steps.length}`, labels.stepCount],
  ].forEach(([count, label]) => {
    const item = makeElement("span", "count-chip");
    item.append(makeElement("strong", "", count), document.createTextNode(` ${label}`));
    counts.append(item);
  });

  const fieldList = document.querySelector("#fields-list");
  fieldList.replaceChildren();
  const requiredFields = analysis.fields.filter((field) => field.required);
  if (!analysis.fields.length) appendEmptyMessage(fieldList, labels.noFields);
  analysis.fields.forEach((field) => {
    const item = makeElement("div", "list-item");
    const header = makeElement("div", "list-item-heading");
    header.append(
      makeElement("strong", "", field.name),
      makeElement(
        "span",
        `field-badge status-badge status-${field.status}`,
        field.status === "optional" ? labels.optional : labels.fieldStatus[field.status],
      ),
    );
    item.append(header, makeElement("p", "", textForLanguage({ en: field.explanation_en, te: field.explanation_te })));
    fieldList.append(item);
  });

  const statusFields = [
    {
      status: "completed",
      count: "#completed-count",
      list: "#completed-fields-list",
      empty: requiredFields.length ? labels.noCompletedFields : labels.noRequiredFields,
      detail: (field) => textForLanguage({
        en: field.status_reason_en || labels.completedReason,
        te: field.status_reason_te || labels.completedReason,
      }),
    },
    {
      status: "missing",
      count: "#missing-count",
      list: "#missing-fields-list",
      empty: requiredFields.length ? labels.noMissingFields : labels.noRequiredFields,
      detail: (field) => {
        const reason = textForLanguage({
          en: field.status_reason_en || labels.missingReason,
          te: field.status_reason_te || labels.missingReason,
        });
        const suggestion = textForLanguage({
          en: field.suggestion_en || labels.missingSuggestion,
          te: field.suggestion_te || labels.missingSuggestion,
        });
        return `${reason} ${suggestion}`;
      },
    },
    {
      status: "unclear",
      count: "#unclear-count",
      list: "#unclear-fields-list",
      empty: requiredFields.length ? labels.noUnclearFields : labels.noRequiredFields,
      detail: (field) => textForLanguage({
        en: field.status_reason_en || labels.unclearReason,
        te: field.status_reason_te || labels.unclearReason,
      }),
    },
  ];
  statusFields.forEach((group) => {
    const matches = requiredFields.filter((field) => field.status === group.status);
    document.querySelector(group.count).textContent = String(matches.length);
    const list = document.querySelector(group.list);
    list.replaceChildren();
    if (!matches.length) appendEmptyMessage(list, group.empty);
    matches.forEach((field) => {
      const item = makeElement("div", "status-list-item");
      item.append(
        makeElement("strong", "", field.name),
        makeElement("p", "", group.detail(field)),
      );
      list.append(item);
    });
  });

  const documentList = document.querySelector("#documents-list");
  documentList.replaceChildren();
  if (!analysis.documents.length) appendEmptyMessage(documentList, labels.noDocuments);
  analysis.documents.forEach((documentInfo) => {
    const item = makeElement("div", "list-item");
    item.append(
      makeElement("strong", "", documentInfo.name),
      makeElement("p", "", textForLanguage({ en: documentInfo.reason_en, te: documentInfo.reason_te })),
    );
    documentList.append(item);
  });

  const stepsList = document.querySelector("#steps-list");
  stepsList.replaceChildren();
  if (!analysis.steps.length) appendEmptyMessage(stepsList, labels.noSteps);
  analysis.steps.forEach((step, index) => {
    const item = makeElement("li", "step-item");
    item.append(
      makeElement("span", "step-number", String(index + 1).padStart(2, "0")),
      makeElement("div", "step-copy"),
    );
    const copy = item.lastElementChild;
    copy.append(
      makeElement("strong", "", textForLanguage({ en: step.title_en, te: step.title_te })),
      makeElement("p", "", textForLanguage({ en: step.detail_en, te: step.detail_te })),
    );
    stepsList.append(item);
  });

  const warningsCard = document.querySelector("#warnings-card");
  const warningsList = document.querySelector("#warnings-list");
  warningsList.replaceChildren();
  warningsCard.hidden = !analysis.warnings.length;
  analysis.warnings.forEach((warning) => {
    warningsList.append(makeElement("li", "", textForLanguage({ en: warning.text_en, te: warning.text_te })));
  });
}

async function analyzeForm() {
  if (!selectedFile || !elements.consent.checked || busy) return;
  showError("");
  busy = true;
  updateAnalyzeButton();
  elements.analyze.classList.add("loading");
  elements.analyze.querySelector("[data-i18n]").textContent = uiStrings().analyzing;
  updateProgress("uploading");
  const formData = new FormData();
  formData.append("file", selectedFile);
  formData.append("consent", "yes");
  formData.append("language", elements.language.value);
  try {
    const result = await uploadAndAnalyze(formData);
    currentAnalysis = result.analysis;
    currentDocument = result.document;
    textWasTruncated = result.text_truncated;
    renderAnalysis();
    elements.results.hidden = false;
    elements.results.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    showError(error instanceof TypeError ? "We couldn't reach the app. Check your connection and try again." : error.message);
  } finally {
    busy = false;
    elements.analyze.classList.remove("loading");
    elements.analyze.querySelector("[data-i18n]").textContent = uiStrings().analyzeButton;
    updateAnalyzeButton();
    if (currentAnalysis) {
      window.setTimeout(() => {
        if (!busy) updateProgress("idle");
      }, 1200);
    } else {
      updateProgress("idle");
    }
  }
}

function downloadGuide() {
  if (!currentAnalysis) return;
  const analysis = currentAnalysis;
  const labels = uiStrings();
  const lines = [
    "FormBridge AI — " + (analysis.title || labels.titleFallback),
    `${currentDocument.name} · ${currentDocument.pages} ${labels.pages}`,
    "",
    labels.purpose,
    textForLanguage({ en: analysis.purpose_en, te: analysis.purpose_te }),
    "",
    labels.summary,
    textForLanguage({ en: analysis.summary_en, te: analysis.summary_te }),
    "",
    labels.field,
    ...analysis.fields.map((field) => `• ${field.name} (${labels.fieldStatus[field.status] || labels.optional}) — ${textForLanguage({ en: field.explanation_en, te: field.explanation_te })}`),
    "",
    labels.completedLabel,
    ...analysis.fields.filter((field) => field.required && field.status === "completed").map((field) =>
      `• ${field.name} — ${textForLanguage({ en: field.status_reason_en, te: field.status_reason_te })}`),
    "",
    labels.missingLabel,
    ...analysis.fields.filter((field) => field.required && field.status === "missing").map((field) =>
      `• ${field.name} — ${textForLanguage({ en: field.suggestion_en, te: field.suggestion_te })}`),
    "",
    labels.unclearLabel,
    ...analysis.fields.filter((field) => field.required && field.status === "unclear").map((field) =>
      `• ${field.name} — ${textForLanguage({ en: field.status_reason_en, te: field.status_reason_te })}`),
    "",
    labels.documents,
    ...(analysis.documents.length
      ? analysis.documents.map((item) => `• ${item.name} — ${textForLanguage({ en: item.reason_en, te: item.reason_te })}`)
      : [labels.noDocuments]),
    "",
    labels.steps,
    ...(analysis.steps.length
      ? analysis.steps.map((item, index) => `${index + 1}. ${textForLanguage({ en: item.title_en, te: item.title_te })} — ${textForLanguage({ en: item.detail_en, te: item.detail_te })}`)
      : [labels.noSteps]),
  ];
  if (analysis.warnings.length) {
    lines.push("", labels.warnings, ...analysis.warnings.map((item) => `• ${textForLanguage({ en: item.text_en, te: item.text_te })}`));
  }
  if (textWasTruncated) lines.push("", labels.truncationDownload);
  lines.push("", labels.disclaimer);

  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "FormBridge-Guide.txt";
  link.click();
  URL.revokeObjectURL(url);
}

elements.dropzone.addEventListener("click", () => elements.input.click());
elements.dropzone.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    elements.input.click();
  }
});
elements.dropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  elements.dropzone.classList.add("drag-over");
});
elements.dropzone.addEventListener("dragleave", () => elements.dropzone.classList.remove("drag-over"));
elements.dropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  elements.dropzone.classList.remove("drag-over");
  chooseFile(event.dataTransfer.files[0]);
});
elements.input.addEventListener("change", () => {
  chooseFile(elements.input.files[0]);
  elements.input.value = "";
});
elements.remove.addEventListener("click", () => {
  selectedFile = null;
  currentAnalysis = null;
  elements.card.hidden = true;
  elements.results.hidden = true;
  elements.consent.checked = false;
  showError("");
  updateAnalyzeButton();
});
elements.consent.addEventListener("change", updateAnalyzeButton);
elements.analyze.addEventListener("click", analyzeForm);
elements.download.addEventListener("click", downloadGuide);
elements.language.addEventListener("change", () => setPageLanguage(elements.language.value));
setPageLanguage(elements.language.value);
