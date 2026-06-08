from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.agents.query_agent import handle_query
from app.database import get_db
from app.schemas import ChatRequest, ChatResponse

router = APIRouter(prefix="/chatbot", tags=["Chatbot"])

@router.post("/", response_model=ChatResponse)
def chatbot_query(payload: ChatRequest, db: Session = Depends(get_db)):
    return ChatResponse(response=handle_query(db, payload.query))
