import sys
import typing

# Monkey patch for Python 3.13 compatibility
if sys.version_info >= (3, 13):
    original_evaluate = typing.ForwardRef._evaluate
    
    def patched_evaluate(self, globalns, localns, *args, recursive_guard=None, **kwargs):
        if recursive_guard is None:
            recursive_guard = set()
        return original_evaluate(self, globalns, localns, *args, recursive_guard=recursive_guard, **kwargs)
    
    typing.ForwardRef._evaluate = patched_evaluate

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth, skills, progress, analytics, recommendations, chat
import app.firebase_config # This initializes Firebase

app = FastAPI(title="SkillMap API")

# Add CORS middleware
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# This tells the backend it's okay to talk to your frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(skills.router)
app.include_router(progress.router)
app.include_router(analytics.router)
app.include_router(recommendations.router)
app.include_router(chat.router)


@app.get("/")
async def read_root():
    return {"message": "Welcome to the SkillMap API!", "status": "online"}

