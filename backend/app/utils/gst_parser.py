"""
gst_parser.py
──────────────────────────────────────────────────────────────────────────────
India-specific GST field extractor.

Handles:
  • GSTIN  (15-char alphanumeric per CBIC spec)
  • CGST   (Central GST)
  • SGST   (State GST)
  • IGST   (Integrated GST — inter-state)
  • UTGST  (Union Territory GST)
  • Cess   (GST Compensation Cess)
  • Taxable Amount (pre-tax base value)
  • GST Type detection (CGST+SGST vs IGST vs UTGST+CGST)
──────────────────────────────────────────────────────────────────────────────
"""

import re
from typing import Optional


# ── GSTIN ─────────────────────────────────────────────────────────────────────
# Format: 2-digit state code + 10-char PAN + 1-digit entity + Z + 1 check char
_GSTIN_PATTERN = re.compile(
    r"\b([0-3][0-9][A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z])\b",
    re.IGNORECASE,
)

_GST_COMPONENT_PATTERNS = {
    "cgst": r"\bcgst\b|\bcentral\s*gst\b|\bcentral\s*tax\b",
    "sgst": r"\bsgst\b|\bstate\s*gst\b|\bstate\s*tax\b",
    "igst": r"\bigst\b|\bintegrated\s*gst\b|\bintegrated\s*tax\b",
    "utgst": r"\butgst\b|\bunion\s*territory\s*gst\b|\but\s*tax\b",
    "cess": r"\bcess\b|\bcompensation\s*cess\b|\bgst\s*cess\b",
}

# ── Taxable Amount patterns ───────────────────────────────────────────────────
_TAXABLE_PATTERN = r"\btaxable\s*(?:value|amount)\b|\bnet\s*(?:total|amount)\b|\bsub\s*[-\s]?total\b|\bbefore\s*tax\b"

# ── GST Rate detect from "@N%" or "N% GST" ───────────────────────────────────
_GST_RATE_PATTERN = re.compile(
    r"(?:@\s*(\d{1,2}(?:\.\d{1,2})?)\s*%|(\d{1,2}(?:\.\d{1,2})?)\s*%\s*gst)",
    re.IGNORECASE,
)


def extract_gstin(text: str) -> Optional[str]:
    """Return first valid GSTIN found in text, else None."""
    match = _GSTIN_PATTERN.search(text)
    return match.group(1).upper() if match else None


def extract_gst_components(text: str) -> dict:
    """Extract all GST component amounts from text."""
    result = {}
    lines = text.lower().splitlines()
    for key, pat in _GST_COMPONENT_PATTERNS.items():
        match_lines = [line for line in lines if re.search(pat, line)]
        if match_lines:
            target_line = match_lines[-1]
            comps = re.findall(r"([\d,]+\.\d{1,2}|[\d,]+)", target_line)
            if comps:
                try:
                    result[key] = float(comps[-1].replace(",", ""))
                except ValueError:
                    pass
    return result


def extract_taxable_amount(text: str) -> Optional[float]:
    """Extract the pre-GST taxable/base amount."""
    lines = text.lower().splitlines()
    match_lines = [line for line in lines if re.search(_TAXABLE_PATTERN, line)]
    if match_lines:
        target_line = match_lines[-1]
        comps = re.findall(r"([\d,]+\.\d{1,2}|[\d,]+)", target_line)
        if comps:
            try:
                return float(comps[-1].replace(",", ""))
            except ValueError:
                pass
    return None


def detect_gst_type(cgst: Optional[float], sgst: Optional[float],
                    igst: Optional[float], utgst: Optional[float]) -> Optional[str]:
    """Classify the GST transaction type."""
    if igst is not None and igst > 0:
        return "IGST"
    if utgst is not None and utgst > 0:
        return "UTGST+CGST"
    if cgst is not None and sgst is not None:
        return "CGST+SGST"
    # Even if only one of cgst/sgst is found, assume intra-state
    if cgst is not None or sgst is not None:
        return "CGST+SGST"
    return None


def parse_gst(text: str) -> dict:
    """
    Main entry point.
    Returns a dict with all GST fields; absent fields are None.
    """
    gstin = extract_gstin(text)
    components = extract_gst_components(text)
    taxable_amount = extract_taxable_amount(text)

    cgst = components.get("cgst")
    sgst = components.get("sgst")
    igst = components.get("igst")
    utgst = components.get("utgst")
    cess = components.get("cess")

    gst_type = detect_gst_type(cgst, sgst, igst, utgst)

    # total GST = sum of all tax components
    total_gst = sum(v for v in [cgst, sgst, igst, utgst, cess] if v is not None) or None

    return {
        "gstin": gstin,
        "gst_type": gst_type,
        "taxable_amount": taxable_amount,
        "cgst": cgst,
        "sgst": sgst,
        "igst": igst,
        "cess": cess,
        "total_gst": total_gst,
    }
