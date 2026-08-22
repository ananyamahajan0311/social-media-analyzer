import io
import pytesseract
from PIL import Image, ImageEnhance, ImageFilter


def extract_ocr(file_bytes: bytes) -> str:
    try:
        image = Image.open(io.BytesIO(file_bytes)).convert("RGB")

        # Improve OCR for screenshots/scanned images
        image = image.resize(
            (image.width * 2, image.height * 2)
        )

        image = ImageEnhance.Contrast(image).enhance(1.5)
        image = image.filter(ImageFilter.SHARPEN)

        text = pytesseract.image_to_string(image)

        if not text.strip():
            raise ValueError("No readable text found in image.")

        return text.strip()

    except Exception as e:
        raise ValueError(f"OCR failed: {e}")