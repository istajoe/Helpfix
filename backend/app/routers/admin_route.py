from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..utils.auth_util import get_current_user
from ..models.dispute_model import Dispute
from ..models.payment_model import Payment
from ..models.service_model import Service

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/disputes")
async def list_disputes(user=Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    if user.role != "admin":
        raise HTTPException(status_code=403)
    res = await db.execute(select(Dispute))
    ds = res.scalars().all()
    return ds


@router.post("/resolve/{dispute_id}")
async def resolve_dispute(dispute_id: int, action: str, note: str = "", user=Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    if user.role != "admin":
        raise HTTPException(status_code=403)
    d = await db.get(Dispute, dispute_id)
    if not d:
        raise HTTPException(status_code=404)
    d.status = "resolved"
    d.admin_note = note
    # action could be "refund"/"release"
    if action == "refund":
        # find payment and mark refunded
        p = await db.get(Payment, d.service_id)  # simplistic, adapt querying
        if p:
            p.status = "refunded"
            db.add(p)
    elif action == "release":
        # release held payment
        q = await db.execute(select(Payment).where(Payment.service_id == d.service_id))
        p = q.scalar_one_or_none()
        if p:
            p.status = "released"
    db.add(d)
    await db.commit()
    return {"ok": True}
