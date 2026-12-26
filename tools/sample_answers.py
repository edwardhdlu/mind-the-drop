"""Sample complete candidate rows once when building a question dataset."""
import random
from collections import Counter


def sample_answers(rows, pool, seed=1, *, metric=None):
    """Draw 51 distinct names. Supply related measurements in the same row."""
    by_name = {}
    for row in rows:
        name = row[0].strip().casefold()
        if name and all(value is not None and value != "" for value in row):
            by_name.setdefault(name, row)
    if len(by_name) < 51:
        raise ValueError(f"{pool} has only {len(by_name)} complete, distinct answers")
    rng = random.Random(f"{pool}:{seed}")
    names = sorted(by_name)
    # Each rank is worth two meters. More than ten tied answers can
    # leave a gap wider than the twenty-meter safe landing range.
    for _ in range(1000):
        chosen = [by_name[name] for name in rng.sample(names, 51)]
        if metric is None or max(Counter(map(metric, chosen)).values()) <= 10:
            return chosen
    raise ValueError(f"{pool} has too many ties to sample safely")
