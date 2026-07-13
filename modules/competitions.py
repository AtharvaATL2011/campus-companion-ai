import json

def load_competitions():
    with open("data/competitions.json", "r") as f:
        return json.load(f)