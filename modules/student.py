import json
import os

DATA_FILE = "data/student.json"


def save_student(student_data):
    with open(DATA_FILE, "w") as f:
        json.dump(student_data, f, indent=4)


def load_student():
    if not os.path.exists(DATA_FILE):
        return {}

    with open(DATA_FILE, "r") as f:
        return json.load(f)