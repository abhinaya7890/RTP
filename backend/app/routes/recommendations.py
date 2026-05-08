from fastapi import APIRouter, Depends
from app.firebase_config import db as firestore_db
from app.utils import get_current_user

router = APIRouter(prefix="/recommend", tags=["recommendations"])

@router.get("/interests")
def get_recommendations(current_user: dict = Depends(get_current_user)):
    user_id = current_user.get("uid")
    
    # Get user's skills to see what they are learning
    user_skills_ref = firestore_db.collection("users").document(user_id).collection("skills")
    user_skill_docs = user_skills_ref.stream()
    learned_skill_ids = [doc.id for doc in user_skill_docs]
    
    # Simple recommendation: fetch skills not in the user's learned list
    skills_ref = firestore_db.collection("skills").limit(5)
    all_skills_docs = skills_ref.stream()
    
    recommendations = []
    for doc in all_skills_docs:
        if doc.id not in learned_skill_ids:
            recommendations.append(doc.to_dict())
            
    return recommendations
