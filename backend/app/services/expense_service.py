from sqlalchemy.orm import Session
from app.models import Expense

def create_expense(db: Session, expense_data: dict, raw_text: str, file_path: str) -> Expense:
    expense = Expense(
        merchant=expense_data.get("merchant"),
        amount=expense_data.get("amount"),
        expense_date=expense_data.get("expense_date"),
        category=expense_data.get("category"),
        raw_text=raw_text,
        file_path=file_path,
        confidence_score=expense_data.get("confidence_score"),
        gstin=expense_data.get("gstin"),
        gst_type=expense_data.get("gst_type"),
        taxable_amount=expense_data.get("taxable_amount"),
        cgst=expense_data.get("cgst"),
        sgst=expense_data.get("sgst"),
        igst=expense_data.get("igst"),
        cess=expense_data.get("cess"),
        receipt_hash=expense_data.get("receipt_hash"),
    )
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return expense

def get_all_expenses(db: Session):
    return db.query(Expense).order_by(Expense.created_at.desc()).all()

def get_expense_by_id(db: Session, expense_id: int):
    return db.query(Expense).filter(Expense.id == expense_id).first()

def delete_expense(db: Session, expense_id: int):
    expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not expense:
        return None
    db.delete(expense)
    db.commit()
    return expense
