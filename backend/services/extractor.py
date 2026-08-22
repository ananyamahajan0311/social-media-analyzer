import io
import pdfplumber
import pytesseract

from services.ocr import extract_ocr


def extract_from_pdf(file_bytes: bytes) -> str:
    text = ""

    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:

            # First try normal PDF text extraction
            for page in pdf.pages:
                page_text = page.extract_text()

                if page_text:
                    text += page_text + "\n"

            # OCR fallback for scanned PDFs
            if not text.strip():
                for page in pdf.pages:
                    image = page.to_image(
                        resolution=150
                    ).original

                    text += (
                        pytesseract.image_to_string(image)
                        + "\n"
                    )

    except Exception as e:
        raise ValueError(
            f"Unable to process PDF: {e}"
        )

    return text.strip()


def extract_from_image(file_bytes: bytes) -> str:
    return extract_ocr(file_bytes)


def extract_text(
    file_bytes: bytes,
    filename: str
) -> str:

    filename = filename.lower()

    if filename.endswith(".pdf"):
        return extract_from_pdf(file_bytes)

    if filename.endswith(
        (".png", ".jpg", ".jpeg")
    ):
        return extract_from_image(file_bytes)

    raise ValueError(
        "Unsupported file type. "
        "Please upload PDF, PNG, JPG, or JPEG."
    )