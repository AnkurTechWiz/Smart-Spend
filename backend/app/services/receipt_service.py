from app.agents.categorization_agent import run_categorization_agent
from app.agents.extraction_agent import run_extraction_agent
from app.agents.validation_agent import run_validation_agent

def process_receipt_data(raw_text: str) -> dict:
    extracted = run_extraction_agent(raw_text)
    
    if not isinstance(extracted, dict):
        extracted = {}
        
    extracted["category"] = run_categorization_agent(extracted.get("merchant"), raw_text)
    return run_validation_agent(extracted)
