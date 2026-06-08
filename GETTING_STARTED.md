# Getting Started with SmartSpend

This guide will help you get SmartSpend up and running in minutes.

## Prerequisites

Before you begin, make sure you have:

- **Python 3.8 or higher** installed
- **Node.js 16 or higher** installed
- **PostgreSQL** database running (or use SQLite for development)
- **Tesseract OCR** installed (optional, for receipt scanning)

## Step-by-Step Setup

### 1. Clone or Download the Project

If you haven't already, get the project files on your machine.

### 2. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

#### Create Virtual Environment

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

#### Install Dependencies

```bash
pip install -r requirements.txt
```

#### Configure Environment

The `.env` file is already configured with PostgreSQL. If you want to use SQLite instead (easier for development), update the `.env` file:

```env
DATABASE_URL=sqlite:///./smartspend.db
UPLOAD_DIR=uploads
SECRET_KEY=your-secret-key-change-this-in-production
```

#### Start the Backend Server

```bash
uvicorn app.main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
```

✅ Backend is now running at `http://localhost:8000`

### 3. Frontend Setup

Open a **new terminal** (keep the backend running) and navigate to the frontend directory:

```bash
cd frontend
```

#### Install Dependencies

```bash
npm install
```

This will install all required packages (React, Vite, Tailwind CSS, etc.)

#### Start the Frontend Server

```bash
npm run dev
```

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

✅ Frontend is now running at `http://localhost:5173`

### 4. Access the Application

1. Open your browser and go to: `http://localhost:5173`
2. You'll see the SmartSpend login page
3. Click "Don't have an account? Sign up →"
4. Create a new account with:
   - Name: Your Name
   - Email: your@email.com
   - Password: (minimum 6 characters)
5. Click "Sign Up"

You're now logged in and ready to use SmartSpend! 🎉

## First Steps

### Upload Your First Receipt

1. Click "Upload Receipt" button or navigate to the Upload page
2. Drag and drop a receipt image (JPG, PNG, WEBP, or PDF)
3. Click "Process Receipt"
4. The AI will automatically extract:
   - Merchant name
   - Amount
   - Date
   - Category

### Explore the Dashboard

- View total spending statistics
- See spending by category
- Check recent transactions
- Get AI-generated insights

### Browse Expenses

- View all your expenses in a table
- Filter by category or status
- Search for specific vendors
- Sort by date, amount, or category

## Troubleshooting

### Backend Won't Start

**Problem:** Port 8000 is already in use
```bash
# Use a different port
uvicorn app.main:app --reload --port 8001
```

**Problem:** Database connection error
- Check your DATABASE_URL in `.env`
- Make sure PostgreSQL is running
- Or switch to SQLite (see Backend Setup above)

**Problem:** Module not found errors
```bash
# Reinstall dependencies
pip install -r requirements.txt
```

### Frontend Won't Start

**Problem:** Port 5173 is already in use
- Vite will automatically try the next available port

**Problem:** Cannot connect to backend
- Make sure backend is running on port 8000
- Check `VITE_API_URL` in `frontend/.env`

**Problem:** Build errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Login/Signup Issues

**Problem:** "Invalid credentials" error
- Make sure you're using the correct email and password
- Password must be at least 6 characters

**Problem:** "Email already exists"
- Try logging in instead of signing up
- Or use a different email address

### Receipt Upload Issues

**Problem:** Upload fails
- Check file size (max 10MB)
- Ensure file format is JPG, PNG, WEBP, or PDF
- Make sure backend is running

**Problem:** No data extracted
- Receipt image quality may be poor
- Try a clearer image
- Ensure Tesseract OCR is installed (optional)

## Development Tips

### Hot Reload

Both backend and frontend support hot reload:
- Backend: Changes to Python files automatically restart the server
- Frontend: Changes to React files automatically refresh the browser

### API Documentation

Visit `http://localhost:8000/docs` to see interactive API documentation (Swagger UI)

### Database Management

**View database:**
- SQLite: Use DB Browser for SQLite
- PostgreSQL: Use pgAdmin or psql

**Reset database:**
```bash
# Delete the database file (SQLite)
rm smartspend.db

# Or drop and recreate (PostgreSQL)
psql -U postgres -c "DROP DATABASE expense_ai; CREATE DATABASE expense_ai;"
```

### Environment Variables

**Backend (.env):**
- `DATABASE_URL`: Database connection string
- `SECRET_KEY`: Secret key for session management
- `UPLOAD_DIR`: Directory for uploaded files
- `OPENAI_API_KEY`: (Optional) For AI features

**Frontend (.env):**
- `VITE_API_URL`: Backend API URL

## Next Steps

- Explore the AI chatbot feature
- Check out the analytics dashboard
- Upload multiple receipts
- Try filtering and searching expenses
- Review the API documentation

## Need Help?

- Check the main README.md for detailed documentation
- Review the API docs at `http://localhost:8000/docs`
- Open an issue on GitHub

Happy expense tracking! 💰
