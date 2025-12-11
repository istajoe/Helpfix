import asyncio
from app.database import engine, Base

from app.models.user_model import User
from app.models.service_model import Service
from app.models.review_model import Review
from app.models.proof_model import Proof
from app.models.payment_model import Payment
from app.models.dispute_model import Dispute


async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

if __name__ == "__main__":
    asyncio.run(init_db())
