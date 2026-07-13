import json

def load_notices():
    with open("data/notices.json", "r") as f:
        return json.load(f)