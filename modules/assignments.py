import json

def load_assignments():
    with open("data/assignments.json", "r") as f:
        return json.load(f)