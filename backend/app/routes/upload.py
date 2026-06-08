from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session
from app.database import get_db
from app.orchestrator.workflow_manager import run_receipt_workflow
from app.schemas import StructuredExpenseData, UploadAndSaveResponse

router = APIRouter(prefix="/upload", tags=["Upload"])

@router.post("/receipt", response_model=UploadAndSaveResponse)
async def upload_receipt(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        result = run_receipt_workflow(file, db)
        return UploadAndSaveResponse(
            filename=result["filename"],
            saved_path=result["saved_path"],
            extracted_text=result["extracted_text"],
            structured_data=StructuredExpenseData(**result["structured_data"]),
            saved_expense=result["saved_expense"],
            gst_breakdown=result.get("gst_breakdown"),
            duplicate_warning=result.get("duplicate_warning")
        )
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Receipt processing failed: {str(e)}")
