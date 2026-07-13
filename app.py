from flask import Flask, jsonify, request, render_template

from modules.school_engine import generate_dashboard
from modules.student import load_student
from modules.calendar import generate_calendar
from modules.assignments import load_assignments
from modules.events import load_events
from modules.notices import load_notices
from modules.competitions import load_competitions
from modules.library import load_library

app = Flask(__name__)


# -------------------------
# Home
# -------------------------

@app.route("/")
def home():
    return render_template("index.html")


# -------------------------
# Dashboard
# -------------------------

@app.route("/dashboard")
def dashboard():
    return jsonify(generate_dashboard())


# -------------------------
# Student Profile
# -------------------------

@app.route("/student")
def student():
    return jsonify(load_student())


# -------------------------
# Calendar
# -------------------------

@app.route("/calendar")
def calendar():
    return jsonify(generate_calendar())


# -------------------------
# Assignments
# -------------------------

@app.route("/assignments")
def assignments():
    return jsonify(load_assignments())


# -------------------------
# Events
# -------------------------

@app.route("/events")
def events():
    return jsonify(load_events())


# -------------------------
# Notices
# -------------------------

@app.route("/notices")
def notices():
    return jsonify(load_notices())


# -------------------------
# Competitions
# -------------------------

@app.route("/competitions")
def competitions():
    return jsonify(load_competitions())


# -------------------------
# Library
# -------------------------

@app.route("/library")
def library():
    return jsonify(load_library())


# -------------------------
# Calendar Drawer API
# -------------------------

@app.route("/day/<date>")
def day(date):

    calendar = generate_calendar()

    for item in calendar:
        if item["date"] == date:
            return jsonify(item)

    return jsonify({
        "date": date,
        "items": []
    })


# -------------------------
# AI Chat (Temporary)
# -------------------------

from modules.chatbot import chat


@app.route("/chat", methods=["GET", "POST"])
def ai_chat():

    if request.method == "GET":
        return jsonify({
            "message": "Campus Companion AI Chat API is running."
        })

    data = request.get_json()

    question = data.get("question", "")

    answer = chat(question)

    return jsonify({
        "answer": answer
    })

# -------------------------
# Health Check
# -------------------------

@app.route("/health")
def health():

    return jsonify({
        "status": "online",
        "backend": "Campus Companion AI",
        "version": "1.0"
    })


# -------------------------
# Run Server
# -------------------------

if __name__ == "__main__":
    app.run(debug=True)