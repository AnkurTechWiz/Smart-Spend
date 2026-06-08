from sqlalchemy import Column, Integer, String, Date, Text, DateTime, Numeric, ForeignKey
from sqlalchemy.sql import func
from app.database import Base

class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    merchant = Column(String(255), nullable=True)
    amount = Column(Numeric(10, 2), nullable=True)
    expense_date = Column(Date, nullable=True)
    category = Column(String(100), nullable=True)
    raw_text = Column(Text, nullable=True)
    file_path = Column(Text, nullable=True)
    confidence_score = Column(Numeric(4, 2), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # ── India GST fields ──────────────────────────────────────────────────────
    gstin = Column(String(20), nullable=True)          # Seller's GSTIN
    gst_type = Column(String(15), nullable=True)       # CGST+SGST | IGST | UTGST+CGST
    taxable_amount = Column(Numeric(10, 2), nullable=True)  # Pre-tax base amount
    cgst = Column(Numeric(10, 2), nullable=True)
    sgst = Column(Numeric(10, 2), nullable=True)
    igst = Column(Numeric(10, 2), nullable=True)
    cess = Column(Numeric(10, 2), nullable=True)

    # ── Duplicate detection ───────────────────────────────────────────────────
    receipt_hash = Column(String(64), nullable=True, index=True)  # SHA-256 fingerprint

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=True)
    email = Column(String(150), unique=True, nullable=False, index=True)
    password_hash = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class UserSession(Base):
    __tablename__ = "user_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    session_token = Column(Text, unique=True, nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
