from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    uid: str
    email: EmailStr
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    pass

class SkillBase(BaseModel):
    name: str
    description: Optional[str] = None
    category: str
    difficulty: str
    level: Optional[str] = None

class SkillCreate(SkillBase):
    pass

class SkillResponse(SkillBase):
    pass

class UserSkillBase(BaseModel):
    skill_id: str
    proficiency_level: int = 0
    status: str = "Learning"

class UserSkillResponse(UserSkillBase):
    id: str
    skill: SkillResponse

class ProgressLogBase(BaseModel):
    skill_id: str
    hours_spent: float
    notes: Optional[str] = None

class ProgressLogCreate(ProgressLogBase):
    pass

class ProgressLogResponse(ProgressLogBase):
    id: str
    timestamp: datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
