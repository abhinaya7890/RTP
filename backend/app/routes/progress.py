from fastapi import APIRouter, Depends, HTTPException
from app.firebase_config import db as firestore_db
from app.schemas import ProgressLogCreate, ProgressLogResponse
from app.utils import get_current_user
from typing import List
from datetime import datetime
import uuid

router = APIRouter(prefix="/progress", tags=["progress"])

@router.post("/log", response_model=ProgressLogResponse)
def log_progress(progress: ProgressLogCreate, current_user: dict = Depends(get_current_user)):
    user_id = current_user.get("uid")
    
    # Update or create UserSkill in a subcollection or separate collection
    user_skill_ref = firestore_db.collection("users").document(user_id).collection("skills").document(str(progress.skill_id))
    user_skill_doc = user_skill_ref.get()
    
    proficiency_level = 0
    if user_skill_doc.exists:
        proficiency_level = user_skill_doc.to_dict().get("proficiency_level", 0)
    
    new_proficiency = min(100, proficiency_level + int(progress.hours_spent * 2))
    
    user_skill_ref.set({
        "skill_id": progress.skill_id,
        "proficiency_level": new_proficiency,
        "last_updated": datetime.utcnow()
    }, merge=True)
    
    # Create Progress Log
    log_id = str(uuid.uuid4())
    log_data = {
        "id": log_id,
        "user_id": user_id,
        "skill_id": progress.skill_id,
        "hours_spent": progress.hours_spent,
        "notes": progress.notes,
        "timestamp": datetime.utcnow()
    }
    
    firestore_db.collection("progress_logs").document(log_id).set(log_data)
    return log_data

@router.get("/history", response_model=List[ProgressLogResponse])
def get_progress_history(current_user: dict = Depends(get_current_user)):
    user_id = current_user.get("uid")
    logs_ref = firestore_db.collection("progress_logs").where("user_id", "==", user_id)
    docs = logs_ref.stream()
    return [doc.to_dict() for doc in docs]
