from sqlalchemy import func, desc
from sqlalchemy.orm import Session
from app.models import Expense
from datetime import date, timedelta
from collections import defaultdict


def _fmt(val) -> str:
    try:
        return f"₹{float(val):,.2f}"
    except Exception:
        return "₹0.00"


def handle_query(db: Session, user_query: str) -> str:
    q = user_query.lower().strip()

    # ── Helper: fetch all expenses ─────────────────────────────────────────────
    all_expenses = db.query(Expense).filter(Expense.amount.isnot(None)).all()

    if not all_expenses:
        return (
            "You don't have any expense records yet. "
            "Upload a receipt first and I'll be able to help analyse your spending!"
        )

    # ── TOTAL SPENDING ─────────────────────────────────────────────────────────
    if any(kw in q for kw in ["total", "how much", "spent so far", "overall"]):
        total = sum(float(e.amount) for e in all_expenses)
        count = len(all_expenses)
        return (
            f"Your **total spending** across **{count} expenses** is **{_fmt(total)}**.\n\n"
            f"You can ask me about categories, merchants, monthly breakdown, or recent transactions!"
        )

    # ── CATEGORIES LIST ────────────────────────────────────────────────────────
    if any(kw in q for kw in ["categor", "breakdown", "split", "types"]):
        cat_totals = defaultdict(float)
        for e in all_expenses:
            cat = e.category or "Uncategorized"
            cat_totals[cat] += float(e.amount)
        sorted_cats = sorted(cat_totals.items(), key=lambda x: x[1], reverse=True)
        total = sum(cat_totals.values())
        lines = "\n".join(
            f"- **{cat}**: {_fmt(amt)} ({amt/total*100:.1f}%)"
            for cat, amt in sorted_cats
        )
        return f"Here's your **spending breakdown by category**:\n\n{lines}\n\n**Total: {_fmt(total)}**"

    # ── SPECIFIC CATEGORY ──────────────────────────────────────────────────────
    category_keywords = {
        "food": ["food", "dining", "restaurant", "eat"],
        "Groceries": ["grocer", "supermarket", "mart"],
        "Travel": ["travel", "transport", "uber", "ola", "cab", "flight", "train"],
        "Shopping": ["shop", "cloth", "fashion", "purchase"],
        "Entertainment": ["entertainment", "movie", "netflix", "game"],
        "Health": ["health", "medical", "medicine", "doctor", "pharmacy"],
        "Utilities": ["utility", "bill", "electricity", "water", "internet"],
    }
    for cat, keywords in category_keywords.items():
        if any(kw in q for kw in keywords):
            cat_expenses = [e for e in all_expenses if e.category and cat.lower() in e.category.lower()]
            if not cat_expenses:
                return f"I don't see any **{cat}** expenses in your records yet."
            total = sum(float(e.amount) for e in cat_expenses)
            count = len(cat_expenses)
            return (
                f"You've spent **{_fmt(total)}** on **{cat}** across **{count} transaction(s)**.\n\n"
                f"That's an average of **{_fmt(total/count)}** per transaction."
            )

    # ── RECENT EXPENSES ────────────────────────────────────────────────────────
    if any(kw in q for kw in ["recent", "last", "latest", "new"]):
        recent = db.query(Expense).filter(Expense.amount.isnot(None)) \
                    .order_by(desc(Expense.created_at)).limit(5).all()
        if not recent:
            return "No recent expenses found."
        lines = "\n".join(
            f"- **{e.merchant or 'Unknown'}** — {_fmt(e.amount)} "
            f"({e.category or 'Uncategorized'}) on {e.expense_date or 'N/A'}"
            for e in recent
        )
        return f"Here are your **5 most recent expenses**:\n\n{lines}"

    # ── HIGHEST / MOST EXPENSIVE ───────────────────────────────────────────────
    if any(kw in q for kw in ["highest", "biggest", "most expensive", "largest", "max"]):
        top = max(all_expenses, key=lambda e: float(e.amount))
        return (
            f"Your **highest expense** is from **{top.merchant or 'Unknown'}** — "
            f"**{_fmt(top.amount)}** ({top.category or 'Uncategorized'}) on {top.expense_date or 'N/A'}."
        )

    # ── LOWEST / CHEAPEST ─────────────────────────────────────────────────────
    if any(kw in q for kw in ["lowest", "smallest", "cheapest", "least", "min"]):
        low = min(all_expenses, key=lambda e: float(e.amount))
        return (
            f"Your **smallest expense** is from **{low.merchant or 'Unknown'}** — "
            f"**{_fmt(low.amount)}** ({low.category or 'Uncategorized'}) on {low.expense_date or 'N/A'}."
        )

    # ── AVERAGE ───────────────────────────────────────────────────────────────
    if any(kw in q for kw in ["average", "avg", "mean", "typical"]):
        total = sum(float(e.amount) for e in all_expenses)
        avg = total / len(all_expenses)
        return (
            f"Your **average expense** is **{_fmt(avg)}** "
            f"(based on {len(all_expenses)} transactions totalling {_fmt(total)})."
        )

    # ── MONTHLY BREAKDOWN ─────────────────────────────────────────────────────
    if any(kw in q for kw in ["month", "monthly", "this month", "last month"]):
        month_totals = defaultdict(float)
        for e in all_expenses:
            if e.expense_date:
                key = e.expense_date.strftime("%B %Y")
                month_totals[key] += float(e.amount)
        if not month_totals:
            return "I couldn't find any dated expenses to show a monthly breakdown."
        sorted_months = sorted(month_totals.items())
        lines = "\n".join(f"- **{m}**: {_fmt(amt)}" for m, amt in sorted_months)
        return f"Here's your **monthly spending breakdown**:\n\n{lines}"

    # ── MERCHANTS ─────────────────────────────────────────────────────────────
    if any(kw in q for kw in ["merchant", "store", "shop name", "vendor", "where"]):
        merchant_totals = defaultdict(float)
        for e in all_expenses:
            m = e.merchant or "Unknown"
            merchant_totals[m] += float(e.amount)
        sorted_m = sorted(merchant_totals.items(), key=lambda x: x[1], reverse=True)[:5]
        lines = "\n".join(f"- **{m}**: {_fmt(amt)}" for m, amt in sorted_m)
        return f"Your **top merchants by spending**:\n\n{lines}"

    # ── COUNT ─────────────────────────────────────────────────────────────────
    if any(kw in q for kw in ["how many", "count", "number of", "transactions"]):
        return (
            f"You have **{len(all_expenses)} expense records** in SmartSpend.\n\n"
            f"Total spent: **{_fmt(sum(float(e.amount) for e in all_expenses))}**"
        )

    # ── SAVINGS / BUDGET TIP ──────────────────────────────────────────────────
    if any(kw in q for kw in ["save", "saving", "cut", "reduce", "tip", "suggest", "advice", "budget"]):
        cat_totals = defaultdict(float)
        for e in all_expenses:
            cat = e.category or "Uncategorized"
            cat_totals[cat] += float(e.amount)
        if cat_totals:
            top_cat = max(cat_totals, key=cat_totals.get)
            top_amt = cat_totals[top_cat]
            return (
                f"💡 **Saving Tip**: Your highest spending category is **{top_cat}** at **{_fmt(top_amt)}**.\n\n"
                f"Consider setting a monthly budget for {top_cat} to control expenses. "
                f"Cutting 20% in this category could save you **{_fmt(top_amt * 0.2)}**!"
            )

    # ── GST / TAX QUERIES ─────────────────────────────────────────────────────
    if any(kw in q for kw in ["gst", "tax", "cgst", "sgst", "igst", "cess"]):
        total_cgst = sum(float(e.cgst) for e in all_expenses if e.cgst)
        total_sgst = sum(float(e.sgst) for e in all_expenses if e.sgst)
        total_igst = sum(float(e.igst) for e in all_expenses if e.igst)
        total_cess = sum(float(e.cess) for e in all_expenses if e.cess)
        
        total_tax = total_cgst + total_sgst + total_igst + total_cess
        
        if total_tax == 0:
            return "You don't have any recorded GST payments yet."
            
        return (
            f"Here is your **GST Breakdown**:\n\n"
            f"- **CGST**: {_fmt(total_cgst)}\n"
            f"- **SGST**: {_fmt(total_sgst)}\n"
            f"- **IGST**: {_fmt(total_igst)}\n"
            f"- **Cess**: {_fmt(total_cess)}\n\n"
            f"**Total GST Paid**: **{_fmt(total_tax)}**"
        )

    # ── FALLBACK: show a summary ───────────────────────────────────────────────
    total = sum(float(e.amount) for e in all_expenses)
    cat_totals = defaultdict(float)
    for e in all_expenses:
        cat = e.category or "Uncategorized"
        cat_totals[cat] += float(e.amount)
    top_cat = max(cat_totals, key=cat_totals.get) if cat_totals else "N/A"

    return (
        f"I'm your SmartSpend AI advisor! Here's a quick summary:\n\n"
        f"- 💰 **Total Spent**: {_fmt(total)}\n"
        f"- 🧾 **Transactions**: {len(all_expenses)}\n"
        f"- 📊 **Top Category**: {top_cat} ({_fmt(cat_totals.get(top_cat, 0))})\n\n"
        f"You can ask me:\n"
        f"- *\"Show my category breakdown\"*\n"
        f"- *\"What's my highest expense?\"*\n"
        f"- *\"How much GST have I paid?\"*\n"
        f"- *\"How much on food?\"*\n"
        f"- *\"Give me saving tips\"*\n"
        f"- *\"Show recent expenses\"*"
    )
