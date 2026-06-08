# SmartSpend - AI-Powered Expense Tracking System

SmartSpend is a full-stack expense management application that uses AI agents to automatically extract, categorize, and analyze expenses from receipt images. Built with FastAPI backend and React frontend.

## Features

- 🤖 AI-powered OCR for receipt text extraction
- 📊 Automatic expense categorization using AI agents
- 💰 Real-time analytics and spending insights
- 📈 Category and monthly spending summaries
- 🔐 Session-based authentication
- 💬 AI chatbot for expense queries
- 📱 Responsive modern UI with dark theme

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **PostgreSQL/SQLite** - Database
- **Tesseract OCR** - Text extraction from images
- **OpenAI/Anthropic** - AI agents for categorization and insights
- **Pydantic** - Data validation

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

## Project Structure

```
smartspend/
├── backend/
│   ├── app/
│   │   ├── agents/          # AI agents for processing
│   │   │   ├── categorization_agent.py
│   │   │   ├── extraction_agent.py
│   │   │   ├── insight_agent.py
│   │   │   ├── query_agent.py
│   │   │   └── validation_agent.py
│   │   ├── orchestrator/    # Workflow management
│   │   ├── routes/          # API endpoints
│   │   │   ├── auth.py
│   │   │   ├── upload.py
│   │   │   ├── expenses.py
│   │   │   ├── analytics.py
│   │   │   └── chatbot.py
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   ├── models.py        # Database models
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── database.py      # Database configuration
│   │   ├── auth.py          # Authentication logic
│   │   └── main.py          # FastAPI app
│   ├── uploads/             # Receipt storage
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # React context providers
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
└── README.md
```

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- Tesseract OCR installed on your system

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file in backend directory:
```env
DATABASE_URL=sqlite:///./smartspend.db
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key  # Optional: for AI features
```

5. Run the backend:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already configured:
```env
VITE_API_URL=http://localhost:8000
```

4. Run the development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## Quick Start

### Option 1: Using Demo Account (Recommended for Testing)

1. Start the backend server:
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn app.main:app --reload
```

2. Start the frontend server:
```bash
cd frontend
npm run dev
```

3. Open browser to `http://localhost:5173`
4. Click "Sign up" and create a new account
5. Start uploading receipts!

### Option 2: Manual Setup

Follow the detailed Backend Setup and Frontend Setup sections above.

## API Endpoints

### Authentication
- `POST /auth/signup` - Create new user account
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user info

### Upload
- `POST /upload/receipt` - Upload and process receipt image

### Expenses
- `GET /expenses` - Get all expenses
- `GET /expenses/{id}` - Get expense by ID
- `DELETE /expenses/{id}` - Delete expense

### Analytics
- `GET /analytics/total-spending` - Get total spending
- `GET /analytics/category-summary` - Get spending by category
- `GET /analytics/monthly-summary` - Get monthly spending trends
- `GET /analytics/insights` - Get AI-generated insights

### Chatbot
- `POST /chatbot` - Query the AI chatbot about expenses

## Usage

1. **Sign Up/Login**: Create an account or login with existing credentials

2. **Upload Receipt**: 
   - Navigate to Upload page
   - Drag & drop or select a receipt image (JPG, PNG, WEBP, PDF)
   - AI will automatically extract merchant, amount, date, and category

3. **View Expenses**: 
   - Browse all expenses in the Expenses page
   - Filter by category, status, or search
   - Sort by date, amount, vendor, etc.

4. **Dashboard**: 
   - View spending statistics
   - See category breakdown
   - Check recent transactions
   - Get AI insights

5. **AI Chatbot**: 
   - Ask questions about your expenses
   - Get spending recommendations
   - Query specific transactions

## AI Agents

The system uses multiple specialized AI agents:

- **Extraction Agent**: Extracts structured data from OCR text
- **Categorization Agent**: Assigns appropriate categories to expenses
- **Validation Agent**: Validates extracted data quality
- **Insight Agent**: Generates spending insights and recommendations
- **Query Agent**: Handles natural language queries about expenses

## Development

### Backend Development
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload
```

### Frontend Development
```bash
cd frontend
npm run dev
```

### Build for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=sqlite:///./smartspend.db
SECRET_KEY=your-secret-key
OPENAI_API_KEY=your-openai-key  # Optional
UPLOAD_DIR=uploads
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

## Security Features

- Session-based authentication with HTTP-only cookies
- Password hashing with bcrypt
- CORS protection
- SQL injection prevention via ORM
- Input validation with Pydantic

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Troubleshooting

### Backend Issues

1. **Database connection error**: Make sure DATABASE_URL in .env is correct
2. **Import errors**: Ensure all dependencies are installed: `pip install -r requirements.txt`
3. **Port already in use**: Change port with `--port 8001`

### Frontend Issues

1. **API connection error**: Verify VITE_API_URL in .env matches backend URL
2. **Build errors**: Delete node_modules and run `npm install` again
3. **CORS errors**: Check backend CORS settings in main.py

## License

MIT License

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using FastAPI and React
# Smart-Spend
