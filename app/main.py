from fastapi import FastAPI,Depends,Header
from fastapi.middleware.cors import CORSMiddleware
from app.routers.users import userrouter

app=FastAPI()

app.include_router(userrouter)
origins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/health")
def health():
    return {"message":"Server is live"}


