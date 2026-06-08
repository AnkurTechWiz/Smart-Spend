from sqlalchemy import func
from sqlalchemy.orm import Session
from app.models import Expense

def get_total_spending(db: Session):
    return float(db.query(func.coalesce(func.sum(Expense.amount), 0)).scalar())

def get_category_summary(db: Session):
    rows = db.query(
        Expense.category,
        func.coalesce(func.sum(Expense.amount), 0).label("total")
    ).group_by(Expense.category).all()
    return [{"category": row.category or "Others", "total": float(row.total)} for row in rows]

def get_monthly_summary(db: Session):
    rows = db.query(
        func.to_char(Expense.expense_date, 'YYYY-MM').label("month"),
        func.coalesce(func.sum(Expense.amount), 0).label("total")
    ).filter(Expense.expense_date.isnot(None)).group_by(
        func.to_char(Expense.expense_date, 'YYYY-MM')
    ).order_by(
        func.to_char(Expense.expense_date, 'YYYY-MM')
    ).all()
    return [{"month": row.month, "total": float(row.total)} for row in rows]
