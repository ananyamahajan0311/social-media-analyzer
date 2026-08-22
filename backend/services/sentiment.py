from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer


analyzer = SentimentIntensityAnalyzer()


def analyze_sentiment(text: str):
    scores = analyzer.polarity_scores(text)
    compound = scores["compound"]

    if compound >= 0.5:
        sentiment = "Positive"
        tone = "Optimistic"

    elif compound <= -0.5:
        sentiment = "Negative"
        tone = "Critical"

    else:
        sentiment = "Neutral"
        tone = "Informative"

    # Confidence reflects how strongly the sentiment
    # leans away from neutral.
    confidence = round(abs(compound) * 100)

    return {
        "sentiment": sentiment,
        "tone": tone,
        "confidence": confidence,
        "scores": {
            "positive": round(scores["pos"] * 100),
            "neutral": round(scores["neu"] * 100),
            "negative": round(scores["neg"] * 100),
        },
    }