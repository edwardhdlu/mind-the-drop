"""Regenerate both mammal questions from the ggplot2 msleep CSV."""
import csv
import json
import sys
from pathlib import Path

from sample_answers import sample_answers


def main(source):
    with open(source, encoding="utf-8-sig") as stream:
        rows = [(r["name"].replace("North American Opossum", "North American opossum"),
                 float(r["sleep_total"]), float(r["bodywt"]))
                for r in csv.DictReader(stream) if r["sleep_total"] and r["bodywt"]]
    sample = sample_answers(rows, "sleep")
    target = Path(__file__).resolve().parents[1] / "dist/nature.js"
    text = target.read_text(encoding="utf-8")
    for index, key in enumerate(("sleep", "mass"), 1):
        start = text.index("{", text.index(f"  {key}:"))
        topic, end = json.JSONDecoder().raw_decode(text, start)
        topic["rows"] = [[row[0], row[0], row[index]] for row in sample]
        updated = json.dumps(topic, ensure_ascii=False).replace("], [", "],\n    [")
        text = text[:start] + updated + text[end:]
    target.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1])
