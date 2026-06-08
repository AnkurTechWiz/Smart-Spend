from datetime import date, datetime
from decimal import Decimal
from typing import List, Optional
from pydantic import BaseModel, ConfigDict


# ── GST Breakdown ─────────────────────────────────────────────────────────────
class GSTBreakdown(BaseModel):
    gstin: Optional[str] = None
    gst_type: Optional[str] = None
    taxable_amount: Optional[float] = None
    cgst: Optional[float] = None
    sgst: Optional[float] = None
    igst: Optional[float] = None
    cess: Optional[float] = None
    total_gst: Optional[float] = None

    @property
    def has_gst(self) -> bool:
        return any(v is not None for v in [self.cgst, self.sgst, self.igst])


# ── Duplicate Warning ─────────────────────────────────────────────────────────
class DuplicateWarning(BaseModel):
    is_duplicate: bool = False
    confidence: int = 0
    reason: Optional[str] = None
    matching_expense_id: Optional[int] = None
    matching_merchant: Optional[str] = None
    matching_amount: Optional[float] = None
    matching_date: Optional[str] = None


# ── Core Expense Schemas ──────────────────────────────────────────────────────
class ExpenseBase(BaseModel):
    merchant: Optional[str] = None
    amount: Optional[Decimal] = None
    expense_date: Optional[date] = None
    category: Optional[str] = None
    raw_text: Optional[str] = None
    file_path: Optional[str] = None
    confidence_score: Optional[Decimal] = None
    # GST fields
    gstin: Optional[str] = None
    gst_type: Optional[str] = None
    taxable_amount: Optional[Decimal] = None
    cgst: Optional[Decimal] = None
    sgst: Optional[Decimal] = None
    igst: Optional[Decimal] = None
    cess: Optional[Decimal] = None
    # Duplicate tracking
    receipt_hash: Optional[str] = None


class ExpenseResponse(ExpenseBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class ExpenseUpdate(BaseModel):
    merchant: Optional[str] = None
    amount: Optional[Decimal] = None
    expense_date: Optional[date] = None
    category: Optional[str] = None
    confidence_score: Optional[Decimal] = None


class StructuredExpenseData(BaseModel):
    merchant: Optional[str] = None
    amount: Optional[float] = None
    expense_date: Optional[str] = None
    category: Optional[str] = None
    confidence_score: Optional[float] = None
    # GST
    gstin: Optional[str] = None
    gst_type: Optional[str] = None
    taxable_amount: Optional[float] = None
    cgst: Optional[float] = None
    sgst: Optional[float] = None
    igst: Optional[float] = None
    cess: Optional[float] = None


class UploadAndSaveResponse(BaseModel):
    filename: str
    saved_path: str
    extracted_text: str
    structured_data: StructuredExpenseData
    saved_expense: ExpenseResponse
    gst_breakdown: Optional[GSTBreakdown] = None
    duplicate_warning: Optional[DuplicateWarning] = None


# ── Analytics Schemas ─────────────────────────────────────────────────────────
class CategorySummaryItem(BaseModel):
    category: str
    total: float

class MonthlySummaryItem(BaseModel):
    month: str
    total: float

class TotalSpendingResponse(BaseModel):
    total_spending: float

class CategorySummaryResponse(BaseModel):
    categories: List[CategorySummaryItem]

class MonthlySummaryResponse(BaseModel):
    months: List[MonthlySummaryItem]


# ── Duplicate Groups ──────────────────────────────────────────────────────────
class DuplicateExpenseItem(BaseModel):
    id: int
    merchant: Optional[str] = None
    amount: Optional[float] = None
    date: Optional[str] = None

class DuplicateGroup(BaseModel):
    confidence: int
    reason: str
    expenses: List[DuplicateExpenseItem]

class DuplicateGroupsResponse(BaseModel):
    groups: List[DuplicateGroup]
    total_duplicates: int


# ── Auth & Chat ───────────────────────────────────────────────────────────────
class SignupRequest(BaseModel):
    name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    response: str
