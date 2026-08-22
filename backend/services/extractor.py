import io
import pdfplumber
import pytesseract
from PIL import Image


def extract_from_pdf(file_bytes: bytes) -> str:
    text = ""

    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"

    return text.strip()


def extract_from_image(file_bytes: bytes) -> str:
    image = Image.open(io.BytesIO(file_bytes))
    return pytesseract.image_to_string(image).strip()


def extract_text(file_bytes: bytes, filename: str) -> str:
    filename = filename.lower()

    if filename.endswith(".pdf"):
        text = extract_from_pdf(file_bytes)

        # If PDF has no selectable text, try OCR on its pages
        if not text:
            with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
                for page in pdf.pages:
                    image = page.to_image(resolution=150).original
                    text += pytesseract.image_to_string(image) + "\n"

        return text.strip()

    if filename.endswith((".png", ".jpg", ".jpeg")):
        return extract_from_image(file_bytes)

    raise ValueError("Unsupported file type")