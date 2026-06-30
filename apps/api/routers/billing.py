"""Stripe $1/month billing router."""
from fastapi import APIRouter, Request, HTTPException, Depends
from fastapi.responses import JSONResponse
import stripe
from settings import settings

stripe.api_key = settings.stripe_secret_key

router = APIRouter()


@router.post("/checkout")
async def create_checkout_session(user_id: str):
    """Create a Stripe checkout session for the $1/month plan."""
    try:
        session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            mode="subscription",
            line_items=[{
                "price": settings.stripe_price_id,
                "quantity": 1,
            }],
            success_url="https://app.zeroloop.io/dashboard?subscribed=true",
            cancel_url="https://zeroloop.io/pricing",
            metadata={"user_id": user_id},
            subscription_data={
                "trial_period_days": 0,
                "metadata": {"user_id": user_id},
            },
        )
        return {"checkout_url": session.url, "session_id": session.id}
    except stripe.StripeError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/webhook")
async def stripe_webhook(request: Request):
    """Handle Stripe webhook events."""
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, settings.stripe_webhook_secret
        )
    except (ValueError, stripe.SignatureVerificationError) as e:
        raise HTTPException(status_code=400, detail=str(e))

    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        user_id = session["metadata"].get("user_id")
        # TODO: Mark user as subscribed in DB
        print(f"✅ User {user_id} subscribed!")

    elif event["type"] == "customer.subscription.deleted":
        sub = event["data"]["object"]
        user_id = sub["metadata"].get("user_id")
        # TODO: Revoke access in DB
        print(f"❌ User {user_id} cancelled subscription")

    return JSONResponse({"received": True})
