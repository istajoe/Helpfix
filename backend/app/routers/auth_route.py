from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models.user_model import User
from ..schemas.auth_schema import RegisterIn, LoginIn, TokenOut
from ..utils.security import hash_password, verify_password, create_access_token, verify_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])


# ---------------- REGISTER ----------------
@router.post("/register", response_model=TokenOut)
async def register(payload: RegisterIn, db: AsyncSession = Depends(get_db)):
    # Check if email exists
    q = await db.execute(select(User).where(User.email == payload.email))
    exists = q.scalar_one_or_none()
    if exists:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Create new user
    user = User(
        email=payload.email,
        password_hash=hash_password(payload.password),
        firstname=payload.firstname,
        lastname=payload.lastname,
        phone=payload.phone,
        role=payload.role
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)

    # Generate token
    token = create_access_token(
        {"id": user.id, "email": user.email, "role": user.role})

    # Return token + user info
    return {
        "access_token": token,
        "user": {
            "id": user.id,
            "firstname": user.firstname,
            "lastname": user.lastname,
            "email": user.email,
            "role": user.role
        }
    }

# ---------------- LOGIN ----------------


@router.post("/login")
async def login(payload: LoginIn, db: AsyncSession = Depends(get_db)):
    q = await db.execute(select(User).where(User.email == payload.email))
    user = q.scalar_one_or_none()

    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(
        {"id": user.id, "email": user.email, "role": user.role}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "firstname": user.firstname,
            "lastname": user.lastname,
            "email": user.email,
            "role": user.role
        }
    }


# ---------------- PROFILE ----------------
# ---------------- CURRENT USER ----------------
@router.get("/me")
async def get_me(request: Request, db: AsyncSession = Depends(get_db)):
    """
    Returns the currently logged-in user based on JWT in Authorization header.
    """
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")

    token = auth_header.split(" ")[1]
    payload = verify_access_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")

    q = await db.execute(select(User).where(User.id == payload["id"]))
    user = q.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "id": user.id,
        "firstname": user.firstname,
        "lastname": user.lastname,
        "email": user.email,
        "role": user.role,
    }
