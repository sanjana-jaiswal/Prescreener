from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import interviews
from app.database import engine, Base
import app.models

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Prescreener",
    description="API for Prescreener AI-powered technical interview platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interviews.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "Prescreener API is running"}