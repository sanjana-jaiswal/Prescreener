import httpx
import os
from dotenv import load_dotenv

load_dotenv()

VAPI_API_KEY = os.getenv("VAPI_API_KEY")
VAPI_ASSISTANT_ID = os.getenv("VAPI_ASSISTANT_ID")
VAPI_BASE_URL = "https://api.vapi.ai"


async def create_web_call(candidate_name: str, candidate_email: str, role: str):
    headers = {
        "Authorization": f"Bearer {VAPI_API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "assistantId": VAPI_ASSISTANT_ID,
        "assistantOverrides": {
            "variableValues": {
                "candidate_name": candidate_name,
                "candidate_email": candidate_email,
                "role": role
            }
        }
    }

    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{VAPI_BASE_URL}/call/web",
            headers=headers,
            json=payload
        )

        if response.status_code not in [200, 201]:
            raise Exception(f"VAPI error {response.status_code}: {response.text}")

        return response.json()