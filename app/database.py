import os
from dotenv import load_dotenv
from sqlmodel import create_engine 
load_dotenv()

database=os.getenv("DatabaseURL")

if not (database):
    raise ValueError("Database not Set in Enviroment Variable OR Database Not Found ")
else:
    engine=create_engine(database,echo=True,pool_pre_ping=True)
