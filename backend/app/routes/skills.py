from fastapi import APIRouter, Depends, HTTPException
from app.firebase_config import db as firestore_db
from app.schemas import SkillCreate, SkillResponse
from typing import List
from app.utils import get_current_user

router = APIRouter(prefix="/skills", tags=["skills"])

@router.get("/", response_model=List[SkillResponse])
def get_skills():
    skills_ref = firestore_db.collection("skills")
    docs = skills_ref.stream()
    return [doc.to_dict() for doc in docs]

@router.post("/", response_model=SkillResponse)
def create_skill(skill: SkillCreate, current_user: dict = Depends(get_current_user)):
    # Only authenticated users can create skills
    skill_ref = firestore_db.collection("skills").document(skill.name)
    if skill_ref.get().exists:
        raise HTTPException(status_code=400, detail="Skill already exists")
    
    skill_data = skill.model_dump()
    skill_ref.set(skill_data)
    return skill_data
