import re
import easyocr

reader = easyocr.Reader(["en"], gpu=False)

def _clean_ocr_text(text: str) -> str:
    """
    Fix common OCR misreads of the Indian Rupee symbol (₹).
    EasyOCR English model often reads '₹' as '8', '%', or 'B'.
    This replaces patterns like 'Total Amount 81141' -> 'Total Amount 1141'.
    """
    # Replace ₹ misread as '8' right before a number (e.g. '81141' → '1141')
    # Only strip if the '8' is preceded by whitespace/start (not mid-number)
    text = re.sub(r'(?<!\d)8(\d{3,})', r'\1', text)
    # Replace stray '%' or 'B' before numbers that look like amounts
    text = re.sub(r'(?<!\w)[%B](\d[\d,]*(?:\.\d{1,2})?)', r'\1', text)
    return text

def extract_text_from_image(file_path: str) -> str:
    results = reader.readtext(file_path, detail=0)
    raw = "\n".join(results).strip()
    return _clean_ocr_text(raw)
