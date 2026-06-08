import re
from datetime import datetime
from typing import Optional

def extract_merchant(text: str) -> Optional[str]:
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    for line in lines:
        if line.lower() not in ["invoice", "receipt", "tax invoice", "bill", "cash receipt", "retail invoice"]:
            return line
    return None

def extract_amount(text: str) -> Optional[float]:
    # Strategy 1: Find "total" keywords and extract the maximum float value on those lines.
    # We scan the last matches since "Total" usually appears at the bottom.
    lines = [line.strip().lower() for line in text.splitlines() if line.strip()]
    total_lines = [line for line in lines if re.search(r"\b(grand total|total amount|amount paid|net amount|total)\b", line)]
    
    if total_lines:
        values = []
        # Check the last matched line
        target_line = total_lines[-1]
        for amt in re.findall(r"([\d,]+\.\d{1,2}|[\d,]+)", target_line):
            try:
                values.append(float(amt.replace(",", "")))
            except ValueError:
                pass
        if values:
            return max(values)

    values = []
    # Strategy 2: Max amount near a currency symbol
    currency_pattern = r"(?:₹|\$|rs\.?|inr|eur|usd|£)\s*([\d,]+(?:\.\d{1,2})?)"
    for amt in re.findall(currency_pattern, text.lower()):
        try:
            values.append(float(amt.replace(",", "")))
        except ValueError:
            pass
            
    if values:
        return max(values)

    # Strategy 3: Max of all explicit decimals found
    for amt in re.findall(r"\b([\d,]+\.\d{1,2})\b", text):
        try:
             values.append(float(amt.replace(",", "")))
        except ValueError:
             pass
             
    return max(values) if values else None

def extract_date(text: str) -> Optional[str]:
    patterns = [
        r"\b(\d{2}/\d{2}/\d{4})\b",
        r"\b(\d{2}-\d{2}-\d{4})\b",
        r"\b(\d{4}-\d{2}-\d{2})\b",
        r"\b(\d{2}/\d{2}/\d{2})\b",
        r"\b(\d{2}-\d{2}-\d{2})\b",
    ]
    formats = [
        "%d/%m/%Y", "%m/%d/%Y",
        "%d-%m-%Y", "%m-%d-%Y",
        "%Y-%m-%d",
        "%d/%m/%y", "%m/%d/%y",
        "%d-%m-%y", "%m-%d-%y",
    ]
    for pattern in patterns:
        for match in re.finditer(pattern, text):
            raw = match.group(1)
            for fmt in formats:
                try:
                    return datetime.strptime(raw, fmt).date().isoformat()
                except ValueError:
                    continue
    return None
