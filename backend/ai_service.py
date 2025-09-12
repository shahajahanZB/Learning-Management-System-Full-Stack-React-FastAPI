
import os
import json
from typing import List, Dict, Any
from sqlalchemy.orm import Session
from openai import OpenAI
from dotenv import load_dotenv

class GroqAIService:
    def __init__(self):
        load_dotenv()
        self.api_key = os.getenv("GROQ_API_KEY")
        self.client = OpenAI(
            api_key=self.api_key,
            base_url="https://api.groq.com/openai/v1"
        )
        self.model = "openai/gpt-oss-20b"  # Updated to new model name

    def _make_request(self, prompt: str, system_message: str = None) -> str:
        messages = []
        if system_message:
            messages.append({"role": "system", "content": system_message})
        else:
            messages.append({"role": "system", "content": "You are an AI assistant for college ERP system. you have to answer in concise manner(very short)."})
        messages.append({"role": "user", "content": prompt})
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                stream=False
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"Exception during Groq API call: {e}")
            return f"AI service error: {str(e)}"

    def _make_streaming_request(self, prompt: str, system_message: str = None):
        """Make streaming request to Groq API"""
        messages = []
        if system_message:
            messages.append({"role": "system", "content": system_message})
        else:
            messages.append({"role": "system", "content": "You are an AI assistant for college ERP system. you have to answer in concise manner(very short)."})
        messages.append({"role": "user", "content": prompt})
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                stream=True
            )
            for chunk in response:
                if chunk.choices[0].delta.content:
                    yield chunk.choices[0].delta.content
        except Exception as e:
            print(f"Exception during Groq API call: {e}")
            yield f"AI service error: {str(e)}"
    
    def generate_student_insight(self, student_data: dict) -> dict:
        prompt = f"Analyze this student profile and provide insights: {json.dumps(student_data)}"
        system_message = "You are an educational data analyst. Provide insights about student potential, recommended courses, and academic advice."
        insight = self._make_request(prompt, system_message)
        return {
            "type": "student_profile_analysis",
            "insight": insight,
            "recommendations": [
                "Consider advanced courses in chosen field",
                "Join relevant student clubs",
                "Explore internship opportunities"
            ]
        }
    
    def evaluate_admission(self, student_id: int, db: Session) -> float:
        prompt = f"Evaluate admission application for student ID {student_id}. Consider academic performance, extracurriculars, and potential."
        evaluation = self._make_request(prompt)
        # In real implementation, parse AI response for numerical score
        score = 85.0  # Simulated score
        return score
    
    def analyze_admission_trends(self, admissions: List) -> dict:
        prompt = f"Analyze admission trends from {len(admissions)} applications. Identify patterns and recommendations."
        analysis = self._make_request(prompt)
        return {
            "total_applications": len(admissions),
            "trend_analysis": analysis,
            "recommendations": [
                "Increase outreach in underrepresented areas",
                "Streamline application process",
                "Implement early decision programs"
            ]
        }
    
    def predict_payment_behavior(self, student_id: int, amount: float) -> dict:
        prompt = f"Predict payment behavior for student {student_id} with fee amount ${amount}. Consider payment history and patterns."
        prediction = self._make_request(prompt)
        return {
            "payment_probability": 0.85,
            "risk_level": "low",
            "recommended_action": "Standard reminder",
            "analysis": prediction
        }
    
    def predict_fee_defaulters(self, students: List) -> dict:
        prompt = f"Analyze {len(students)} students to predict potential fee defaulters. Provide risk assessment."
        analysis = self._make_request(prompt)
        return {
            "high_risk_students": [],
            "medium_risk_students": [],
            "recommendations": analysis
        }
    
    def optimize_room_allocation(self, student_id: int, room_type: str, preferences: str, db: Session) -> dict:
        prompt = f"Optimize room allocation for student {student_id}. Room type: {room_type}. Preferences: {preferences}"
        optimization = self._make_request(prompt)
        return {
            "room_id": 101,  # Simulation
            "compatibility_score": 0.92,
            "reasoning": optimization
        }
    
    def analyze_hostel_occupancy(self, rooms: List) -> dict:
        prompt = f"Analyze hostel occupancy patterns from {len(rooms)} rooms. Provide insights and optimization suggestions."
        analysis = self._make_request(prompt)
        return {
            "occupancy_rate": 0.87,
            "optimization_suggestions": analysis,
            "predicted_demand": "high"
        }
    
    def optimize_exam_schedule(self, exam_data: dict, db: Session) -> List[dict]:
        prompt = f"Optimize exam schedule: {json.dumps(exam_data)}"
        schedule = self._make_request(prompt)
        return [
            {
                "subject": "Mathematics",
                "exam_date": "2024-12-15",
                "room": "Hall A",
                "duration": 180
            }
        ]
    
    def analyze_student_performance(self, student_id: int, db: Session) -> dict:
        prompt = f"Analyze academic performance for student {student_id}. Provide insights and improvement recommendations."
        analysis = self._make_request(prompt)
        return {
            "performance_trend": "improving",
            "strengths": ["Mathematics", "Science"],
            "areas_for_improvement": ["English", "History"],
            "detailed_analysis": analysis
        }
    
    def generate_dashboard_insights(self, db: Session) -> dict:
        prompt = "Generate comprehensive dashboard insights for college ERP system. Include key metrics and trends."
        insights = self._make_request(prompt)
        return {
            "key_metrics": {
                "total_students": 1250,
                "admission_rate": 0.78,
                "fee_collection_rate": 0.92,
                "hostel_occupancy": 0.85
            },
            "ai_insights": insights,
            "alerts": [
                "Fee collection deadline approaching",
                "Hostel maintenance required in Block A"
            ]
        }
    
    def generate_institutional_predictions(self, db: Session) -> dict:
        prompt = "Provide predictive analytics for institutional planning including enrollment, revenue, and resource requirements."
        predictions = self._make_request(prompt)
        return {
            "enrollment_prediction": {
                "next_semester": 1300,
                "growth_rate": 0.04
            },
            "revenue_forecast": {
                "fee_collection": 950000,
                "confidence": 0.89
            },
            "detailed_predictions": predictions
        }
    
    def chat_assistant(self, query: str, user: dict) -> str:
        system_message = f"You are a helpful college ERP assistant. User role: {user.get('role', 'student')}"
        response = self._make_request(query, system_message)
        return response

    def chat_assistant_stream(self, query: str, user: dict):
        """Streaming version of chat assistant"""
        system_message = f"You are a helpful college ERP assistant. User role: {user.get('role', 'student')}"
        return self._make_streaming_request(query, system_message)
    
    def process_document(self, file_data: str, doc_type: str) -> dict:
        prompt = f"Process {doc_type} document and extract relevant information for ERP system."
        processed = self._make_request(prompt)
        return {
            "document_type": doc_type,
            "extracted_data": {},
            "confidence": 0.94,
            "processing_notes": processed
        }
    
    def get_student_recommendations(self, student_id: int, db: Session) -> dict:
        prompt = f"Generate personalized recommendations for student {student_id} based on their academic profile and performance."
        recommendations = self._make_request(prompt)
        return {
            "academic_recommendations": recommendations,
            "suggested_courses": ["Advanced Mathematics", "Computer Science"],
            "extracurricular_activities": ["Debate Club", "Tech Society"]
        }
