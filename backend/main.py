from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import google.generativeai as genai
from pypdf import PdfReader
import tempfile
import os
import json

# Load environment variables
load_dotenv()

# Create FastAPI app
app = FastAPI()

cors_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "*").split(",")
    if origin.strip()
]

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini API
gemini_api_key = os.getenv("GEMINI_API_KEY")

if not gemini_api_key:
    raise RuntimeError("GEMINI_API_KEY is missing from the backend .env file")

genai.configure(api_key=gemini_api_key)

# Load Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")


@app.get("/health")
async def health():
    return {"status": "ok"}


# Function to extract text from PDF
def extract_text_from_pdf(path):
    reader = PdfReader(path)

    text = ""

    for page in reader.pages:
        extracted = page.extract_text()

        if extracted:
            text += extracted

    return text


# API Route
@app.post("/analyze-script")
async def analyze_script(file: UploadFile = File(...)):

    # Get file extension
    suffix = file.filename.rsplit(".", 1)[-1].lower() if file.filename else ""

    if suffix not in {"pdf", "txt"}:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and TXT script files are supported.",
        )

    # Save uploaded file temporarily
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{suffix}") as temp:
        temp.write(await file.read())
        temp_path = temp.name

    try:
        # Extract text
        if suffix == "pdf":
            text = extract_text_from_pdf(temp_path)

        else:
            with open(temp_path, "r", encoding="utf-8") as f:
                text = f.read()

    finally:
        os.remove(temp_path)

    if not text.strip():
        raise HTTPException(
            status_code=400,
            detail="No readable text was found in the uploaded script.",
        )

    # AI Prompt
    prompt = f"""
    Analyze this movie or web series script.

    Extract:
    - Characters
    - Locations
    - Props
    - VFX requirements
    - Dubbing requirements
    - Production tasks

    Return ONLY valid JSON.

    Example format:

    {{
      "characters": [],
      "locations": [],
      "props": [],
      "vfx": [],
      "dubbing": [],
      "tasks": []
    }}

    Script:
    {text}
    """

    # Gemini Response
    try:
        response = model.generate_content(prompt)

    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"Gemini analysis failed: {e}",
        ) from e

    cleaned = (
        response.text
        .replace("```json", "")
        .replace("```", "")
        .strip()
    )

    # Convert AI response into JSON
    try:
        data = json.loads(cleaned)

        return data

    except Exception as e:

        return {
            "error": str(e),
            "raw_output": cleaned
        }
