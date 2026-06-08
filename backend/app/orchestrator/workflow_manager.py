from sqlalchemy.orm import Session
from app.services.expense_service import create_expense
from app.services.ocr_service import process_receipt_ocr
from app.services.receipt_service import process_receipt_data
from app.utils.file_handler import save_uploaded_file
from app.utils.duplicate_checker import compute_receipt_hash, find_duplicate
from app.schemas import GSTBreakdown

def run_receipt_workflow(file, db: Session):
    file_path = save_uploaded_file(file)
    extracted_text = process_receipt_ocr(file_path)
    structured_data = process_receipt_data(extracted_text)
    
    # Duplicate checking
    receipt_hash = compute_receipt_hash(extracted_text)
    duplicate_warning = find_duplicate(
        db=db,
        merchant=structured_data.get("merchant"),
        amount=structured_data.get("amount"),
        expense_date=structured_data.get("expense_date"),
        receipt_hash=receipt_hash
    )
    
    # Add receipt_hash so it's saved in DB
    structured_data["receipt_hash"] = receipt_hash
    saved_expense = create_expense(db, structured_data, extracted_text, file_path)

    # GST Breakdown logic
    gst_breakdown = None
    if any(structured_data.get(k) is not None for k in ["cgst", "sgst", "igst"]):
        gst_breakdown = {
            "gstin": structured_data.get("gstin"),
            "gst_type": structured_data.get("gst_type"),
            "taxable_amount": structured_data.get("taxable_amount"),
            "cgst": structured_data.get("cgst"),
            "sgst": structured_data.get("sgst"),
            "igst": structured_data.get("igst"),
            "cess": structured_data.get("cess"),
            "total_gst": structured_data.get("total_gst") or sum(filter(None, [
                structured_data.get("cgst"),
                structured_data.get("sgst"),
                structured_data.get("igst"),
                structured_data.get("cess")
            ])) or None
        }

    return {
        "filename": file.filename,
        "saved_path": file_path,
        "extracted_text": extracted_text,
        "structured_data": structured_data,
        "saved_expense": saved_expense,
        "gst_breakdown": gst_breakdown,
        "duplicate_warning": duplicate_warning
    }
