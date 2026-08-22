import os
from google import genai


def rewrite_post(text: str, platform: str):

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        return {
            "rewritten_text": text,
            "changes": [
                "Add a stronger opening hook.",
                "Include a clear call-to-action.",
                "Use platform-appropriate hashtags.",
            ],
            "ai_available": False
        }

    client = genai.Client(api_key=api_key)

    prompt = f"""
You are an expert social media content strategist.

Improve the following {platform} post to increase engagement.

Rules:
- Preserve the original meaning.
- Do not invent facts.
- Create a strong opening hook.
- Improve readability.
- Add a natural call-to-action.
- Keep it appropriate for {platform}.
- Add relevant hashtags only where appropriate.
- Do not use excessive emojis.
- Return ONLY valid JSON.

Return exactly:
{{
  "rewritten_text": "...",
  "changes": [
    "...",
    "...",
    "..."
  ]
}}

Original post:
{text}
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt
    )

    result = response.text.strip()

    # Remove markdown JSON fences if returned
    result = result.replace("```json", "").replace("```", "").strip()

    import json

    try:
        data = json.loads(result)

        return {
            "rewritten_text": data["rewritten_text"],
            "changes": data["changes"],
            "ai_available": True
        }

    except Exception:
        return {
            "rewritten_text": result,
            "changes": [
                "Improved hook and readability.",
                "Added stronger engagement language."
            ],
            "ai_available": True
        }