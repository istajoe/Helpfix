from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth_route, vendors_route, service_route, payment_route, upload_route, admin_route, review_route
import asyncio

app = FastAPI(title="Helpfix API")

origins = [
    "http://localhost:3000",  # React dev server
    # You can add more origins if needed
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI!"}


app.include_router(auth_route.router)
app.include_router(vendors_route.router)
app.include_router(service_route.router)
app.include_router(payment_route.router)
app.include_router(upload_route.router)
app.include_router(review_route.router)
app.include_router(admin_route.router)


@app.on_event("startup")
async def startup():
    # Create tables in dev (use Alembic for production/migrations)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
