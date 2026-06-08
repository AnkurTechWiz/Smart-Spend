"""
duplicate_checker.py
──────────────────────────────────────────────────────────────────────────────
Detects potential duplicate receipts using a multi-signal similarity score.

Signals (in priority order):
  1. SHA-256 hash match          → 100% confidence (exact duplicate)
  2. Merchant + Amount + Date    → 95%  confidence (same receipt, re-uploaded)
  3. Merchant + Amount, date ±2d → 80%  confidence (very likely duplicate)
  4. Merchant + Amount only      → 65%  confidence (possible duplicate)

Returns None when no significant match is found.
──────────────────────────────────────────────────────────────────────────────
"""

import hashlib
import re
from datetime import date, timedelta
from typing import Optional

from sqlalchemy.orm import Session


def _normalize(text: str) -> str:
    """Strip whitespace/punctuation and lowercase for robust hashing."""
    text = text.lower()
    text = re.sub(r"[^\w]", "", text)          # keep alphanumerics only
    text = re.sub(r"\s+", "", text)
    return text


def compute_receipt_hash(raw_text: str) -> str:
    """Return SHA-256 hex digest of normalised receipt text."""
    normalised = _normalize(raw_text)
    return hashlib.sha256(normalised.encode("utf-8")).hexdigest()


def _normalize_merchant(merchant: Optional[str]) -> str:
    if not merchant:
        return ""
    return re.sub(r"\s+", " ", merchant.strip().lower())


def find_duplicate(
    db: Session,
    merchant: Optional[str],
    amount: Optional[float],
    expense_date: Optional[str],     # ISO string "YYYY-MM-DD" or None
    receipt_hash: str,
    exclude_id: Optional[int] = None,
) -> Optional[dict]:
    """
    Scan existing expenses for a potential duplicate.

    Returns a dict:
        {
            "is_duplicate": True,
            "confidence": <int 0–100>,
            "reason": "<human-readable reason>",
            "matching_expense_id": <int>,
            "matching_merchant": <str>,
            "matching_amount": <float>,
            "matching_date": <str|None>,
        }
    or None if no duplicate found.
    """
    from app.models import Expense   # local import to avoid circular deps

    # ── Fetch candidate expenses ──────────────────────────────────────────────
    query = db.query(Expense).filter(Expense.amount.isnot(None))
    if exclude_id:
        query = query.filter(Expense.id != exclude_id)
    all_expenses = query.all()

    if not all_expenses:
        return None

    norm_merchant = _normalize_merchant(merchant)

    # Parse incoming date
    parsed_date: Optional[date] = None
    if expense_date:
        try:
            parsed_date = date.fromisoformat(expense_date)
        except ValueError:
            pass

    best_match = None
    best_confidence = 0

    for exp in all_expenses:
        confidence = 0
        reason = ""

        # Signal 1: exact hash match
        if exp.receipt_hash and exp.receipt_hash == receipt_hash:
            confidence = 100
            reason = "Identical receipt content (hash match)"
            if confidence > best_confidence:
                best_confidence = confidence
                best_match = (exp, reason)
            continue   # can't get higher, skip rest

        # Signal 2–4: fuzzy matching
        # -- merchant similarity
        merchant_match = False
        if norm_merchant and exp.merchant:
            exp_norm_m = _normalize_merchant(exp.merchant)
            # simple substring or exact match
            if exp_norm_m and (
                exp_norm_m == norm_merchant
                or norm_merchant in exp_norm_m
                or exp_norm_m in norm_merchant
            ):
                merchant_match = True

        # -- amount similarity (within 1 %)
        amount_match = False
        if amount is not None and exp.amount is not None:
            try:
                delta = abs(float(exp.amount) - amount)
                if delta < 0.01 * max(amount, 1):   # ≤1% difference
                    amount_match = True
            except (TypeError, ValueError):
                pass

        # -- date similarity (±2 days)
        date_match = False
        exact_date_match = False
        if parsed_date and exp.expense_date:
            delta_days = abs((exp.expense_date - parsed_date).days)
            if delta_days == 0:
                date_match = True
                exact_date_match = True
            elif delta_days <= 2:
                date_match = True

        # Score
        if merchant_match and amount_match and exact_date_match:
            confidence = 95
            reason = "Same merchant, amount, and date"
        elif merchant_match and amount_match and date_match:
            confidence = 80
            reason = "Same merchant and amount, date within 2 days"
        elif merchant_match and amount_match:
            confidence = 65
            reason = "Same merchant and amount"
        else:
            continue   # not enough evidence

        if confidence > best_confidence:
            best_confidence = confidence
            best_match = (exp, reason)

    if best_match and best_confidence >= 65:
        exp, reason = best_match
        return {
            "is_duplicate": True,
            "confidence": best_confidence,
            "reason": reason,
            "matching_expense_id": exp.id,
            "matching_merchant": exp.merchant or "Unknown",
            "matching_amount": float(exp.amount),
            "matching_date": exp.expense_date.isoformat() if exp.expense_date else None,
        }

    return None


def find_all_duplicate_groups(db: Session) -> list[dict]:
    """
    Scan all expenses and return groups of likely duplicates.
    Each group is a list of expense IDs with shared similarity.
    Returns a list of group dicts.
    """
    from app.models import Expense

    expenses = (
        db.query(Expense)
        .filter(Expense.amount.isnot(None))
        .order_by(Expense.created_at.asc())
        .all()
    )

    # Track which IDs are already grouped
    grouped_ids: set[int] = set()
    groups: list[dict] = []

    for i, exp_a in enumerate(expenses):
        if exp_a.id in grouped_ids:
            continue

        group_members = []
        for exp_b in expenses[i + 1:]:
            if exp_b.id in grouped_ids:
                continue
            similarity = _expense_similarity(exp_a, exp_b)
            if similarity["confidence"] >= 65:
                if not group_members:
                    group_members.append({
                        "id": exp_a.id,
                        "merchant": exp_a.merchant,
                        "amount": float(exp_a.amount),
                        "date": exp_a.expense_date.isoformat() if exp_a.expense_date else None,
                    })
                group_members.append({
                    "id": exp_b.id,
                    "merchant": exp_b.merchant,
                    "amount": float(exp_b.amount),
                    "date": exp_b.expense_date.isoformat() if exp_b.expense_date else None,
                })
                grouped_ids.add(exp_b.id)

        if group_members:
            grouped_ids.add(exp_a.id)
            groups.append({
                "confidence": similarity["confidence"],
                "reason": similarity["reason"],
                "expenses": group_members,
            })

    return groups


def _expense_similarity(exp_a, exp_b) -> dict:
    """Internal helper: return similarity score between two Expense ORM objects."""
    # Hash match
    if exp_a.receipt_hash and exp_b.receipt_hash and exp_a.receipt_hash == exp_b.receipt_hash:
        return {"confidence": 100, "reason": "Identical receipt content (hash match)"}

    norm_a = _normalize_merchant(exp_a.merchant)
    norm_b = _normalize_merchant(exp_b.merchant)
    merchant_match = bool(norm_a and norm_b and (
        norm_a == norm_b or norm_a in norm_b or norm_b in norm_a
    ))

    amount_match = False
    if exp_a.amount and exp_b.amount:
        try:
            delta = abs(float(exp_a.amount) - float(exp_b.amount))
            amount_match = delta < 0.01 * max(float(exp_a.amount), 1)
        except (TypeError, ValueError):
            pass

    date_match = False
    exact_date = False
    if exp_a.expense_date and exp_b.expense_date:
        delta_days = abs((exp_a.expense_date - exp_b.expense_date).days)
        if delta_days == 0:
            date_match = True
            exact_date = True
        elif delta_days <= 2:
            date_match = True

    if merchant_match and amount_match and exact_date:
        return {"confidence": 95, "reason": "Same merchant, amount, and date"}
    if merchant_match and amount_match and date_match:
        return {"confidence": 80, "reason": "Same merchant and amount, date within 2 days"}
    if merchant_match and amount_match:
        return {"confidence": 65, "reason": "Same merchant and amount"}

    return {"confidence": 0, "reason": ""}
