import json

def load_library():
    with open("data/library.json", "r") as f:
        return json.load(f)