# SmartSpend API Reference

Base URL: `http://localhost:8000`

All endpoints use JSON for request and response bodies unless otherwise specified.

## Authentication

SmartSpend uses session-based authentication with HTTP-only cookies. After login, the session cookie is automatically included in subsequent requests.

### Sign Up

Create a new user account.

**Endpoint:** `POST /auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:** `200 OK`
```json
{
  "message": "User created successfully",
  "user_id": 1
}
```

**Errors:**
- `400 Bad Request` - Email already exists

---

### Login

Authenticate a user and create a session.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:** `200 OK`
```json
{
  "message": "Login successful"
}
```

**Response Headers:**
- `Set-Cookie: session_token=<token>; HttpOnly; SameSite=Lax`

**Errors:**
- `401 Unauthorized` - Invalid credentials

---

### Get Current User

Get information about the currently logged-in user.

**Endpoint:** `GET /auth/me`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Errors:**
- `401 Unauthorized` - Not logged in or invalid session

---

### Logout

End the current user session.

**Endpoint:** `POST /auth/logout`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
{
  "message": "Logged out"
}
```

---

## Upload

### Upload Receipt

Upload a receipt image for processing. The system will extract text using OCR, then use AI agents to extract structured data.

**Endpoint:** `POST /upload/receipt`

**Headers:**
- `Cookie: session_token=<token>`
- `Content-Type: multipart/form-data`

**Request Body:**
- `file`: Receipt image file (JPG, PNG, WEBP, PDF)

**Response:** `200 OK`
```json
{
  "filename": "receipt_123.jpg",
  "saved_path": "uploads/abc123.jpg",
  "extracted_text": "WALMART\nTotal: $45.99\nDate: 2024-03-15",
  "structured_data": {
    "merchant": "Walmart",
    "amount": 45.99,
    "expense_date": "2024-03-15",
    "category": "Shopping",
    "confidence_score": 0.85
  },
  "saved_expense": {
    "id": 1,
    "merchant": "Walmart",
    "amount": 45.99,
    "expense_date": "2024-03-15",
    "category": "Shopping",
    "raw_text": "WALMART\nTotal: $45.99\nDate: 2024-03-15",
    "file_path": "uploads/abc123.jpg",
    "confidence_score": 0.85,
    "created_at": "2024-03-15T10:30:00Z"
  }
}
```

**Errors:**
- `400 Bad Request` - Invalid file format or processing error
- `401 Unauthorized` - Not logged in
- `500 Internal Server Error` - Receipt processing failed

---

## Expenses

### Get All Expenses

Retrieve all expenses for the current user.

**Endpoint:** `GET /expenses`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "merchant": "Walmart",
    "amount": 45.99,
    "expense_date": "2024-03-15",
    "category": "Shopping",
    "raw_text": "WALMART\nTotal: $45.99",
    "file_path": "uploads/abc123.jpg",
    "confidence_score": 0.85,
    "created_at": "2024-03-15T10:30:00Z"
  },
  {
    "id": 2,
    "merchant": "Starbucks",
    "amount": 12.50,
    "expense_date": "2024-03-14",
    "category": "Food & Dining",
    "raw_text": "STARBUCKS\nTotal: $12.50",
    "file_path": "uploads/def456.jpg",
    "confidence_score": 0.92,
    "created_at": "2024-03-14T08:15:00Z"
  }
]
```

**Errors:**
- `401 Unauthorized` - Not logged in

---

### Get Expense by ID

Retrieve a specific expense by its ID.

**Endpoint:** `GET /expenses/{expense_id}`

**Headers:**
- `Cookie: session_token=<token>`

**Path Parameters:**
- `expense_id` (integer) - The expense ID

**Response:** `200 OK`
```json
{
  "id": 1,
  "merchant": "Walmart",
  "amount": 45.99,
  "expense_date": "2024-03-15",
  "category": "Shopping",
  "raw_text": "WALMART\nTotal: $45.99",
  "file_path": "uploads/abc123.jpg",
  "confidence_score": 0.85,
  "created_at": "2024-03-15T10:30:00Z"
}
```

**Errors:**
- `401 Unauthorized` - Not logged in
- `404 Not Found` - Expense not found

---

### Delete Expense

Delete a specific expense.

**Endpoint:** `DELETE /expenses/{expense_id}`

**Headers:**
- `Cookie: session_token=<token>`

**Path Parameters:**
- `expense_id` (integer) - The expense ID

**Response:** `200 OK`
```json
{
  "message": "Expense deleted successfully"
}
```

**Errors:**
- `401 Unauthorized` - Not logged in
- `404 Not Found` - Expense not found

---

## Analytics

### Get Total Spending

Get the total amount spent across all expenses.

**Endpoint:** `GET /analytics/total-spending`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
{
  "total_spending": 1234.56
}
```

**Errors:**
- `401 Unauthorized` - Not logged in

---

### Get Category Summary

Get spending breakdown by category.

**Endpoint:** `GET /analytics/category-summary`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
{
  "categories": [
    {
      "category": "Food & Dining",
      "total": 450.25
    },
    {
      "category": "Shopping",
      "total": 320.50
    },
    {
      "category": "Transport",
      "total": 180.00
    }
  ]
}
```

**Errors:**
- `401 Unauthorized` - Not logged in

---

### Get Monthly Summary

Get spending breakdown by month.

**Endpoint:** `GET /analytics/monthly-summary`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
{
  "months": [
    {
      "month": "2024-03",
      "total": 1234.56
    },
    {
      "month": "2024-02",
      "total": 987.65
    }
  ]
}
```

**Errors:**
- `401 Unauthorized` - Not logged in

---

### Get Insights

Get AI-generated insights about spending patterns.

**Endpoint:** `GET /analytics/insights`

**Headers:**
- `Cookie: session_token=<token>`

**Response:** `200 OK`
```json
{
  "insights": "Your spending this month is 15% higher than last month. Food & Dining is your largest expense category at $450.25. Consider setting a budget for dining out to reduce expenses."
}
```

**Errors:**
- `401 Unauthorized` - Not logged in

---

## Chatbot

### Query Chatbot

Ask the AI chatbot questions about your expenses.

**Endpoint:** `POST /chatbot`

**Headers:**
- `Cookie: session_token=<token>`
- `Content-Type: application/json`

**Request Body:**
```json
{
  "query": "How much did I spend on food last month?"
}
```

**Response:** `200 OK`
```json
{
  "response": "You spent $450.25 on Food & Dining last month. This includes 12 transactions, with the largest being $85.50 at a restaurant."
}
```

**Errors:**
- `401 Unauthorized` - Not logged in

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "detail": "Error message describing what went wrong"
}
```

### 401 Unauthorized
```json
{
  "detail": "Not logged in"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error message"
}
```

---

## Data Models

### User
```typescript
{
  id: number
  name: string
  email: string
  created_at: string (ISO 8601)
}
```

### Expense
```typescript
{
  id: number
  merchant: string | null
  amount: number | null
  expense_date: string | null (YYYY-MM-DD)
  category: string | null
  raw_text: string | null
  file_path: string | null
  confidence_score: number | null (0.0 - 1.0)
  created_at: string (ISO 8601)
}
```

### Category Summary Item
```typescript
{
  category: string
  total: number
}
```

### Monthly Summary Item
```typescript
{
  month: string (YYYY-MM)
  total: number
}
```

---

## Rate Limiting

Currently, there are no rate limits implemented. This may change in production.

## CORS

The API allows requests from:
- `http://localhost:5173`
- `http://127.0.0.1:5173`

Credentials (cookies) are allowed.

## Interactive Documentation

Visit `http://localhost:8000/docs` for interactive Swagger UI documentation where you can test all endpoints directly in your browser.
