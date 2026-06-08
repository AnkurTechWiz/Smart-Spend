from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.agents.insight_agent import generate_insights
from app.database import get_db
from app.schemas import (
    CategorySummaryItem,
    CategorySummaryResponse,
    MonthlySummaryItem,
    MonthlySummaryResponse,
    TotalSpendingResponse,
)
from app.services.analytics_service import get_category_summary, get_monthly_summary, get_total_spending

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/total-spending", response_model=TotalSpendingResponse)
def total_spending(db: Session = Depends(get_db)):
    return TotalSpendingResponse(total_spending=get_total_spending(db))

@router.get("/category-summary", response_model=CategorySummaryResponse)
def category_summary(db: Session = Depends(get_db)):
    data = get_category_summary(db)
    return CategorySummaryResponse(categories=[CategorySummaryItem(**item) for item in data])

@router.get("/monthly-summary", response_model=MonthlySummaryResponse)
def monthly_summary(db: Session = Depends(get_db)):
    data = get_monthly_summary(db)
    return MonthlySummaryResponse(months=[MonthlySummaryItem(**item) for item in data])

@router.get("/insights")
def insights(db: Session = Depends(get_db)):
    return {"insights": generate_insights(get_total_spending(db), get_category_summary(db))}
