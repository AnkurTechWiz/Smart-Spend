import os
import sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.database import SessionLocal
from app.services.expense_service import create_expense

def test_db():
    print("Connecting to DB...")
    db = SessionLocal()
    expense_data = {
        "merchant": "test",
        "amount": 100,
        "expense_date": "2024-01-01",
        "category": "Food",
        "confidence_score": 0.5,
        "receipt_hash": "testhash",
        "gstin": "test",
        "gst_type": "CGST",
        "taxable_amount": 100,
        "cgst": 10,
        "sgst": 10,
        "igst": 0,
        "cess": 0
    }

    try:
        print("Testing DB insert...")
        exp = create_expense(db, expense_data, "raw_text", "file.png")
        print(f"Success! Inserted {exp.id}")
        
        # Cleanup
        from app.models import Expense
        db.delete(exp)
        db.commit()
        print("Cleanup success.")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    test_db()
