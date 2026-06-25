import random


def generate_meeting_id() -> str:
    blocks = ["".join(str(random.randint(0, 9)) for _ in range(size)) for size in (3, 4, 3)]
    return "-".join(blocks)
