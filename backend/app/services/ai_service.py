# AI service
import os
from dotenv import load_dotenv

load_dotenv()

class AIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
    
    @staticmethod
    def get_recommendation(user_id: int):
        return {"recommendation": "Learn FastAPI"}
    
    @staticmethod
    def get_skill_insights(skill_name: str):
        return {"insight": f"Tips for improving your {skill_name} skills"}