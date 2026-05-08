from fastapi import APIRouter, Depends, HTTPException, status
from app.utils import get_current_user

router = APIRouter(prefix="/auth", tags=["auth"])

@router.get("/me")
def get_me(current_user: dict = Depends(get_current_user)):
    return current_user
