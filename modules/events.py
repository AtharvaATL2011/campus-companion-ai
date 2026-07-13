import json

def load_events():
    with open("data/events.json", "r") as f:
        return json.load(f)