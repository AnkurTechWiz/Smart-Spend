from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import DuplicateGroupsResponse
from app.utils.duplicate_checker import find_all_duplicate_groups

router = APIRouter(prefix="/duplicates", tags=["duplicates"])

@router.get("/", response_model=DuplicateGroupsResponse)
def get_duplicates(db: Session = Depends(get_db)):
    """Scan all expenses and return groups of likely duplicates."""
    groups = find_all_duplicate_groups(db)
    
    # Calculate sum of duplicates
    total_duplicates = sum(len(g["expenses"]) for g in groups)
    
    return {
        "groups": groups,
        "total_duplicates": total_duplicates
    }
