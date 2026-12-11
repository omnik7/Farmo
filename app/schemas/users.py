from pydantic import BaseModel,EmailStr

class userSignUp(BaseModel):
    full_name:str
    email:EmailStr
    mobile:str
    password:str
    role:str
class userLogin(BaseModel):
    email:EmailStr
    password:str
    