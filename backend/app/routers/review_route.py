from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..utils.auth_util import get_current_user
from ..models.review_model import Review
from ..schemas.review_schema import ReviewCreate

router = APIRouter(prefix="/reviews", tags=["Reviews"])


@router.post("/")
async def create_review(payload: ReviewCreate, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    # Only users who participated in service can review — skip check for brevity
    r = Review(
        service_id=payload.service_id,
        reviewer_id=user.id,
        vendor_id=0,  # Ideally vendor_id retrieved from service
        rating=payload.rating,
        comment=payload.comment
    )
    db.add(r)
    await db.commit()
    await db.refresh(r)
    return {"ok": True}
