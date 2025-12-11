from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models.service_model import Service
from ..schemas.service_schema import ServiceCreate, ServiceOut
from ..utils.auth_util import get_current_user
from ..models.user_model import User

router = APIRouter(prefix="/services", tags=["Services"])


@router.post("/", response_model=ServiceOut)
async def create_service(payload: ServiceCreate, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    if user.role != "buyer":
        raise HTTPException(
            status_code=403, detail="Only buyers may create services")
    svc = Service(
        buyer_id=user.id,
        category=payload.category,
        description=payload.description,
        address=payload.address,
        lat=payload.lat,
        lng=payload.lng,
        price=payload.price,
        status="created"
    )
    db.add(svc)
    await db.commit()
    await db.refresh(svc)
    return svc


@router.get("/{service_id}", response_model=ServiceOut)
async def get_service(service_id: int, db: AsyncSession = Depends(get_db)):
    svc = await db.get(Service, service_id)
    if not svc:
        raise HTTPException(status_code=404, detail="Service not found")
    return svc


@router.post("/{service_id}/accept")
async def accept_service(service_id: int, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    if user.role != "vendor":
        raise HTTPException(
            status_code=403, detail="Only vendors may accept services")
    svc = await db.get(Service, service_id)
    if not svc:
        raise HTTPException(status_code=404, detail="Service not found")
    if svc.status not in ("created",):
        raise HTTPException(
            status_code=400, detail="Service cannot be accepted")
    svc.vendor_id = user.id
    svc.status = "accepted"
    db.add(svc)
    await db.commit()
    await db.refresh(svc)
    return {"status": "accepted"}


@router.post("/{service_id}/start")
async def start_service(service_id: int, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = await db.get(Service, service_id)
    if not svc:
        raise HTTPException(status_code=404)
    if svc.vendor_id != user.id:
        raise HTTPException(status_code=403)
    svc.status = "in_progress"
    db.add(svc)
    await db.commit()
    await db.refresh(svc)
    return {"status": "in_progress"}


@router.post("/{service_id}/complete")
async def complete_service(service_id: int, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    svc = await db.get(Service, service_id)
    if not svc:
        raise HTTPException(status_code=404)
    if svc.vendor_id != user.id:
        raise HTTPException(status_code=403)
    svc.status = "completed"
    db.add(svc)
    await db.commit()
    return {"status": "completed"}
