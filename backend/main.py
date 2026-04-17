from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import random
import time

app = FastAPI()

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Poultry Diagnostics API is running"}

@app.post("/diagnose")
async def diagnose_image(file: UploadFile = File(...)):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    # Simulate processing time
    time.sleep(1) 
    
    # Mock AI logic based on the prompt's examples
    diagnoses = [
        {
            "diagnosis": "Coccidiosis",
            "scientific_name": "Eimeria spp.",
            "severity": "High",
            "recommendation": "Treat with Amprolium in water immediately and change litter.",
            "confidence": 0.89
        },
        {
            "diagnosis": "Viral Enteritis",
            "scientific_name": "N/A",
            "severity": "Moderate",
            "recommendation": "Provide supportive care and electrolytes to the flock.",
            "confidence": 0.75
        },
        {
            "diagnosis": "Healthy",
            "scientific_name": "N/A",
            "severity": "None",
            "recommendation": "Continue standard hygiene and monitoring.",
            "confidence": 0.98
        }
    ]
    
    # Randomly select a diagnosis for demonstration
    result = random.choice(diagnoses)
    
    return {
        "filename": file.filename,
        "result": result
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
