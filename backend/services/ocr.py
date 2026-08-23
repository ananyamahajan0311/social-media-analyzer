import io
import pytesseract
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)
def extract_ocr(file_bytes: bytes) -> str:
    try:
        image = Image.open(io.BytesIO(file_bytes)).convert("RGB")

        # Enlarge image
        image = image.resize(
            (image.width * 2, image.height * 2),
            Image.Resampling.LANCZOS
        )

        # Grayscale
        image = ImageOps.grayscale(image)

        # Improve contrast and sharpness
        image = ImageEnhance.Contrast(image).enhance(2.0)
        image = ImageEnhance.Sharpness(image).enhance(2.0)

        # Threshold
        image = image.point(lambda p: 255 if p > 160 else 0)

        text = pytesseract.image_to_string(
            image,
            config="--psm 6"
        ).strip()

        if not text:
            # Second attempt without threshold
            image = Image.open(io.BytesIO(file_bytes)).convert("RGB")
            image = image.resize(
                (image.width * 2, image.height * 2),
                Image.Resampling.LANCZOS
            )

            text = pytesseract.image_to_string(
                image,
                config="--psm 6"
            ).strip()

        if not text:
            raise ValueError("No readable text found in image.")

        return text

    except Exception as e:
        raise ValueError(f"OCR failed: {e}")