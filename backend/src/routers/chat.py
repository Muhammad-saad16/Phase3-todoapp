from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os
import time

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

@router.post("/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        # Simulate processing delay for realistic feel
        time.sleep(0.5)
        
        user_msg = request.message.lower()
        
        # Simple rule-based responses for now
        # In a real app, this would connect to an LLM
        response = "I'm not sure how to help with that yet."
        
        if "hello" in user_msg or "hi" in user_msg:
            response = "Hello! Welcome to TaskFlow. How can I assist you with your tasks today?"
        elif "task" in user_msg:
            response = "You can manage your tasks in the Dashboard. Would you like me to guide you there?"
        elif "price" in user_msg or "cost" in user_msg:
            response = "We offer flexible pricing starting at $29/mo. Check out our Pricing section for more details!"
        elif "help" in user_msg:
            response = "I can help you navigate the app, explain features, or answer questions about pricing. What do you need?"
        else:
            response = f"I received your message: '{request.message}'. I'm currently in demo mode, but I'll be smarter soon!"
            
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
