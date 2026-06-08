from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes.analytics import router as analytics_router
from app.routes.auth import router as auth_router
from app.routes.chatbot import router as chatbot_router
from app.routes.expenses import router as expenses_router
from app.routes.upload import router as upload_router
from app.routes.duplicates import router as duplicates_router
import app.models  # noqa

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Smart Spend Fullstack Backend",
    description="Backend with OCR, analytics, chatbot, and session-based auth",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(expenses_router)
app.include_router(analytics_router)
app.include_router(chatbot_router)
app.include_router(auth_router)
app.include_router(duplicates_router)

@app.get("/")
def home():
    return {"message": "Backend is running successfully"}

@app.get("/health")
def health():
    return {"status": "ok"}
