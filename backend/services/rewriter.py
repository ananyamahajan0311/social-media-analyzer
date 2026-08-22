import os
import json

from google import genai


def rewrite_post(text: str, platform: str):

    api_key = os.getenv("GEMINI_API_KEY")

    # Graceful fallback when Gemini is unavailable
    if not api_key:
        return {
            "rewritten_text": text,
            "changes": [
                "Add a stronger opening hook.",
                "Include a clear call-to-action.",
                "Use platform-appropriate hashtags.",
            ],
            "ai_available": False,
        }

    try:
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
- Keep the rewritten version concise.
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
            contents=prompt,
        )

        result = response.text.strip()

        # Remove Markdown code fences if Gemini adds them
        if result.startswith("```"):
            result = result.replace("```json", "")
            result = result.replace("```", "")
            result = result.strip()

        data = json.loads(result)

        rewritten_text = data.get(
            "rewritten_text",
            text
        )

        changes = data.get(
            "changes",
            ["Improved the post for better engagement."]
        )

        return {
            "rewritten_text": rewritten_text,
            "changes": changes,
            "ai_available": True,
        }

    except Exception as e:

        print(f"GEMINI REWRITE ERROR: {repr(e)}")

        return {
            "rewritten_text": text,
            "changes": [
                "AI rewriting is temporarily unavailable.",
                "Please try again or use the manual recommendations.",
            ],
            "ai_available": False,
        }