from fastapi import APIRouter,HTTPException
from sqlalchemy import text
import bcrypt
from sqlalchemy.exc import IntegrityError
from app.database import engine
from app.schemas.users import userLogin,userSignUp
userrouter=APIRouter(prefix="/users",tags=["users"])

@userrouter.post("/Signup")
def signup(user:userSignUp):
    hash_pw=bcrypt.hashpw(user.password.encode("utf-8"),bcrypt.gensalt()).decode("utf-8")
    user_data={
        "full_name":user.full_name,
        "email":user.email,
        "mobile":user.mobile,
        "password_hash":hash_pw,
        "role":user.role
    }
    with engine.begin() as conn:
        try:
            conn.execute(
                text(
                    "INSERT INTO users (full_name,email,mobile,password_hash,role) Values(:full_name,:email,:mobile,:password_hash,:role)"
                    ),
                    user_data
                        )
        except IntegrityError:
            raise HTTPException(status_code=400,detail="Email already registered")
            
        return {"message":"user registered"}

@userrouter.post("/Login")
def logIn(user:userLogin):
    with engine.connect() as conn:
        query=text("select id , full_name ,email ,password_hash,role From users where email=:email")
        user_data=conn.execute(query,user.model_dump()).mappings().first()
        if not user_data or not bcrypt.checkpw(user.password.encode("utf-8"),user_data["password_hash"].encode("utf-8")):
            raise HTTPException(status_code=401,detail="Invalid Password or Email")


        return {"id":user_data["id"],"full_name":user_data["full_name"],"role":user_data["role"]}
    