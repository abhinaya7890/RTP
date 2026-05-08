from fastapi import APIRouter, Depends
from app.firebase_config import db as firestore_db
from app.utils import get_current_user

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/skill-distribution")
def get_skill_distribution(current_user: dict = Depends(get_current_user)):
    user_id = current_user.get("uid")
    # Get user's skills from the subcollection
    user_skills_ref = firestore_db.collection("users").document(user_id).collection("skills")
    docs = user_skills_ref.stream()
    
    # Calculate distribution
    distribution = {}
    for doc in docs:
        data = doc.to_dict()
        # In a real app, we'd fetch the skill category from the 'skills' collection
        # For simplicity, we'll return a mock or basic distribution
        distribution["General"] = distribution.get("General", 0) + data.get("proficiency_level", 0)
    
    return [{"category": k, "proficiency": v} for k, v in distribution.items()]

@router.get("/progress-over-time")
def get_progress_over_time(current_user: dict = Depends(get_current_user)):
    return {"data": "Progress over time data"}
