import os
import sys

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.schemas import StructuredExpenseData, GSTBreakdown, ExpenseResponse
from app.utils.gst_parser import parse_gst
from pydantic import ValidationError
from datetime import datetime

raw_text = """
HARI MAYA ENTERPRISES
GSTIN: 29AWJPS1234F1Z1
CGST 2.5%
2340.00
SGST 2.5%
2340.00
Grand Total
93633.00
"""

def test():
    # Simulate extraction
    extracted = {
        "merchant": "HARI MAYA ENTERPRISES",
        "amount": 93633.0,
        "expense_date": None,
        "category": "Office Supplies",
        "confidence_score": 0.8
    }
    gst_data = parse_gst(raw_text)
    extracted.update(gst_data)

    print("Extracted Data:", extracted)
    try:
        struct = StructuredExpenseData(**extracted)
        print("Structured Data parsing success!")
        
        # Test GST Breakdown mapping
        gst_breakdown_dict = None
        if any(extracted.get(k) is not None for k in ["cgst", "sgst", "igst"]):
            gst_breakdown_dict = {
                "gstin": extracted.get("gstin"),
                "gst_type": extracted.get("gst_type"),
                "taxable_amount": extracted.get("taxable_amount"),
                "cgst": extracted.get("cgst"),
                "sgst": extracted.get("sgst"),
                "igst": extracted.get("igst"),
                "cess": extracted.get("cess"),
                "total_gst": extracted.get("total_gst") or sum(filter(None, [
                    extracted.get("cgst"),
                    extracted.get("sgst"),
                    extracted.get("igst"),
                    extracted.get("cess")
                ])) or None
            }
            
        print("GST Breakdown Dict:", gst_breakdown_dict)
        gbd = GSTBreakdown(**gst_breakdown_dict)
        print("GST Breakdown parsing success!")
        
        # Mock Expense DB model dictionary
        expense_dict = {
            "id": 1,
            "created_at": datetime.now(),
            "merchant": extracted.get("merchant"),
            "amount": extracted.get("amount"),
            "expense_date": extracted.get("expense_date"),
            "category": extracted.get("category"),
            "raw_text": raw_text,
            "file_path": "test.jpg",
            "confidence_score": extracted.get("confidence_score"),
            "gstin": extracted.get("gstin"),
            "gst_type": extracted.get("gst_type"),
            "taxable_amount": extracted.get("taxable_amount"),
            "cgst": extracted.get("cgst"),
            "sgst": extracted.get("sgst"),
            "igst": extracted.get("igst"),
            "cess": extracted.get("cess"),
            "receipt_hash": "hash"
        }
        resp = ExpenseResponse(**expense_dict)
        print("ExpenseResponse parsing success!")
        
    except ValidationError as e:
        print("ValidationError:", e)

if __name__ == "__main__":
    test()
