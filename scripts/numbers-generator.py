from pprint import pprint
from random import randint


def get_digit_pairs(l1: int, l2: int, entries: int) -> list[tuple[int, int]]:
    return [
        (
            randint(10 ** (l1 - 1), 10**l1 - 1),
            randint(10 ** (l2 - 1), 10**l2 - 1),
        )
        for i in range(entries)
    ]


def main() -> None:
    pprint(get_digit_pairs(2, 2, 20))


if __name__ == "__main__":
    main()
