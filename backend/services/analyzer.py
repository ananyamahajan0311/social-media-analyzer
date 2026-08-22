import re


def analyze_text(text: str, platform: str):

    words = text.split()
    word_count = len(words)
    char_count = len(text)

    hashtags = re.findall(r"#\w+", text)
    questions = text.count("?")

    cta_words = [
        "comment", "share", "follow", "subscribe",
        "tell me", "what do you think", "let me know",
        "agree", "thoughts"
    ]

    has_cta = any(word in text.lower() for word in cta_words)

    sentences = re.split(r"[.!?]+", text)
    sentences = [s.strip() for s in sentences if s.strip()]

    avg_sentence_length = (
        word_count / len(sentences)
        if sentences else word_count
    )

    emoji_count = len(
        re.findall(
            r"[\U0001F300-\U0001FAFF]",
            text
        )
    )

    # -------------------------
    # Platform-specific scoring
    # -------------------------

    if platform.lower() == "linkedin":

        length_score = 20 if 50 <= word_count <= 250 else 10

        hook_score = 20 if len(sentences) >= 1 and len(sentences[0].split()) <= 20 else 10

        cta_score = 20 if has_cta or questions > 0 else 5

        readability_score = 20 if avg_sentence_length <= 25 else 10

        hashtag_score = 20 if 1 <= len(hashtags) <= 5 else 10

    elif platform.lower() == "instagram":

        length_score = 20 if 20 <= word_count <= 150 else 10

        hook_score = 20 if len(sentences) >= 1 else 10

        cta_score = 20 if has_cta or questions > 0 else 5

        readability_score = 20 if avg_sentence_length <= 20 else 10

        hashtag_score = 20 if 3 <= len(hashtags) <= 10 else 5

    else:  # X

        length_score = 20 if char_count <= 280 else 5

        hook_score = 20 if word_count >= 5 else 10

        cta_score = 20 if has_cta or questions > 0 else 5

        readability_score = 20 if avg_sentence_length <= 20 else 10

        hashtag_score = 20 if 1 <= len(hashtags) <= 3 else 10

    total = round(
        (
            length_score
            + hook_score
            + cta_score
            + readability_score
            + hashtag_score
        ) / 100 * 100
    )

    suggestions = []

    if length_score < 20:
        suggestions.append(
            "Adjust the post length to better fit the selected platform."
        )

    if hook_score < 20:
        suggestions.append(
            "Strengthen the opening sentence to create a stronger hook."
        )

    if cta_score < 20:
        suggestions.append(
            "Add a call-to-action or question to encourage engagement."
        )

    if readability_score < 20:
        suggestions.append(
            "Shorten long sentences to improve readability."
        )

    if hashtag_score < 20:
        suggestions.append(
            "Use a more appropriate number of relevant hashtags."
        )

    return {
        "platform": platform,
        "score": total,
        "metrics": {
            "word_count": word_count,
            "character_count": char_count,
            "hashtags": len(hashtags),
            "questions": questions,
            "has_cta": has_cta,
            "emoji_count": emoji_count,
            "average_sentence_length": round(avg_sentence_length, 1)
        },
        "breakdown": {
            "length": length_score,
            "hook": hook_score,
            "cta": cta_score,
            "readability": readability_score,
            "hashtags": hashtag_score
        },
        "suggestions": suggestions
    }