from modules.student import load_student
from modules.calendar import generate_calendar
from modules.assignments import load_assignments
from modules.events import load_events
from modules.notices import load_notices
from modules.competitions import load_competitions
from modules.library import load_library


def generate_dashboard():
    student = load_student()
    calendar = generate_calendar()
    assignments = load_assignments()
    events = load_events()
    notices = load_notices()
    competitions = load_competitions()
    library = load_library()

    dashboard = {
        "student": student,
        "calendar": calendar,
        "assignments": assignments,
        "events": events,
        "notices": notices,
        "competitions": competitions,
        "library": library,
        "summary": {
            "message": f"Welcome back, {student['name']}!",
            "pending_assignments": len(assignments),
            "upcoming_events": len(events),
            "attendance": "94%",
            "next_event": competitions[0]["title"] if competitions else "No upcoming competitions"
        }
    }

    return dashboard