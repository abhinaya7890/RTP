from datetime import datetime, timedelta
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from app.firebase_config import verify_token, db as firestore_db

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    # Verify Firebase token
    decoded_token = verify_token(token)
    if not decoded_token:
        raise credentials_exception
    
    user_id = decoded_token.get("uid")
    email = decoded_token.get("email")
    
    # Get user from Firestore (or create if not exists - SaaS pattern)
    user_ref = firestore_db.collection("users").document(user_id)
    user_doc = user_ref.get()
    
    if not user_doc.exists:
        # Create user profile in Firestore if it doesn't exist
        user_data = {
            "uid": user_id,
            "email": email,
            "full_name": decoded_token.get("name", ""),
            "created_at": datetime.utcnow()
        }
        user_ref.set(user_data)
        return user_data
    
    return user_doc.to_dict()

