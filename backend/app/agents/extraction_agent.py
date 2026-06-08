from app.utils.parser import extract_amount, extract_date, extract_merchant
from app.utils.gst_parser import parse_gst


def run_extraction_agent(raw_text: str) -> dict:
    extracted = {
        "merchant": extract_merchant(raw_text),
        "amount": extract_amount(raw_text),
        "expense_date": extract_date(raw_text),
    }
    # Merge GST fields into the same dict
    gst_data = parse_gst(raw_text)
    extracted.update(gst_data)
    return extracted
