from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter(prefix="/chat", tags=["chat"])

class Message(BaseModel):
    role: str  # "user" or "assistant"
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

SYSTEM_PROMPT = """You are SkillMap AI, an expert learning coach embedded in a skill-tracking application called SkillMap. 
Your role is to help users:
- Plan their learning journey and career paths
- Recommend what skills to learn next based on their goals
- Explain technical concepts clearly and concisely
- Provide study tips, resources, and roadmaps
- Motivate and guide learners through challenges

Keep responses concise, practical, and encouraging. Use bullet points for lists. 
Don't mention PostgreSQL databases or any internal implementation details.
Focus purely on being a helpful learning companion."""

@router.post("/")
async def chat(request: ChatRequest):
    if not GROQ_API_KEY:
        raise HTTPException(status_code=503, detail="Groq API key not configured")

    try:
        from groq import Groq
        client = Groq(api_key=GROQ_API_KEY)

        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        for msg in request.messages:
            messages.append({"role": msg.role, "content": msg.content})

        completion = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=messages,
            temperature=0.7,
            max_tokens=512,
        )

        reply = completion.choices[0].message.content
        return {"reply": reply}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Groq error: {str(e)}")
