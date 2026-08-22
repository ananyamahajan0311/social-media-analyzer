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

    return {
        "sentiment": sentiment,
        "tone": tone,
        "confidence": round(abs(compound) * 100)
    }