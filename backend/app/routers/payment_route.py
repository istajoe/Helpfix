from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..utils.auth_util import get_current_user
from ..models.payment_model import Payment
from ..models.service_model import Service
from ..models.user_model import User
from ..utils.payment_provider import create_payment_intent, verify_provider_payment
from ..schemas.payment_schema import PaymentCreate, PaymentOut
from ..config import settings

router = APIRouter(prefix="/payments", tags=["Payments"])


@router.post("/create", response_model=PaymentOut)
async def create_payment(payload: PaymentCreate, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    # buyer triggers payment for a service
    svc = await db.get(Service, payload.service_id)
    if not svc:
        raise HTTPException(status_code=404, detail="Service not found")
    if svc.buyer_id != user.id:
        raise HTTPException(
            status_code=403, detail="Not the buyer of this service")
    # create provider intent
    intent = await create_payment_intent(payload.service_id, payload.amount, payload.currency, return_url=settings.BASE_URL)
    payment = Payment(
        service_id=payload.service_id,
        buyer_id=user.id,
        vendor_id=svc.vendor_id,
        amount=payload.amount,
        currency=payload.currency,
        status="pending",
        provider_txn_id=intent["provider_txn_id"]
    )
    db.add(payment)
    await db.commit()
    await db.refresh(payment)
    return {"id": payment.id, "service_id": payment.service_id, "amount": payment.amount, "status": payment.status}

# provider webhook (mock)


@router.post("/webhook")
async def payment_webhook(request: Request, db: AsyncSession = Depends(get_db)):
    payload = await request.json()
    provider_txn_id = payload.get("provider_txn_id")
    if not provider_txn_id:
        raise HTTPException(status_code=400)
    # find payment
    q = await db.execute(select(Payment).where(Payment.provider_txn_id == provider_txn_id))
    payment = q.scalar_one_or_none()
    if not payment:
        raise HTTPException(status_code=404)
    # verify with provider
    info = await verify_provider_payment(provider_txn_id)
    if info["status"] == "success":
        payment.status = "held"
        # set service status to 'paid'
        svc = await db.get(Service, payment.service_id)
        svc.status = "paid"
        db.add(payment)
        db.add(svc)
        await db.commit()
    return {"ok": True}


@router.post("/{payment_id}/release")
async def release_payment(payment_id: int, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    # Only admin or buyer may trigger release; in real flow buyer approval triggers the release
    q = await db.execute(select(Payment).where(Payment.id == payment_id))
    payment = q.scalar_one_or_none()
    if not payment:
        raise HTTPException(status_code=404)
    # Only admin or buyer:
    if user.role not in ("admin",) and user.id != payment.buyer_id:
        raise HTTPException(status_code=403)
    # call provider to transfer funds (mock)
    # On success:
    payment.status = "released"
    svc = await db.get(Service, payment.service_id)
    svc.status = "approved"
    db.add(payment)
    db.add(svc)
    await db.commit()
    return {"status": "released"}
