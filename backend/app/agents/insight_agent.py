def generate_insights(total_spending: float, category_summary: list) -> list:
    insights = [f"Your total recorded spending is ₹{total_spending:.2f}."]
    if category_summary:
        top_category = max(category_summary, key=lambda x: x["total"])
        insights.append(f"Your highest spending category is {top_category['category']} at ₹{top_category['total']:.2f}.")
    if total_spending > 5000:
        insights.append("Your spending is relatively high. You may want to review recent expenses.")
    return insights
