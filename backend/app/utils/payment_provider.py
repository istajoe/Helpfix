from ..config import settings
import uuid
import httpx

# This module implements a minimal provider interface. For production replace with real provider API calls.


async def create_payment_intent(service_id: int, amount: float, currency: str, return_url: str = None):
    """
    Mock implementation returns a fake provider_txn_id and a pay_url.
    Replace with Flutterwave/Paystack/Stripe integration.
    """
    provider_txn_id = f"mock-{uuid.uuid4().hex}"
    pay_url = f"{settings.BASE_URL}/mock-pay/{provider_txn_id}"  # dev-only
    # In real provider: call provider API and return checkout link or client secret
    return {"provider_txn_id": provider_txn_id, "payment_url": pay_url}


async def verify_provider_payment(provider_txn_id: str):
    # Mock always success. In real life call provider to confirm status
    return {"status": "success", "provider_txn_id": provider_txn_id}
