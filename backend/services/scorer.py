def get_platform_limits(platform: str) -> tuple[int, int]:
    platform = platform.lower()

    limits = {
        "linkedin": (50, 250),
        "instagram": (20, 150),
        "twitter": (5, 50),
        "x": (5, 50),
    }

    return limits.get(platform, (20, 200))


def calculate_length_score(
    word_count: int,
    platform: str
) -> int:
    minimum, maximum = get_platform_limits(platform)

    if minimum <= word_count <= maximum:
        return 20

    return 10


def calculate_engagement_score(
    length_score: int,
    hook_score: int,
    cta_score: int,
    readability_score: int,
    hashtag_score: int
) -> int:

    total = (
        length_score
        + hook_score
        + cta_score
        + readability_score
        + hashtag_score
    )

    return round(total)