from modules.assignments import load_assignments
from modules.events import load_events
from modules.notices import load_notices
from modules.competitions import load_competitions
from modules.library import load_library


def generate_calendar():

    calendar = {}

    # Assignments
    for assignment in load_assignments():

        date = assignment["due_date"]

        calendar.setdefault(date, []).append({
            "type": "Assignment",
            "title": assignment["title"],
            "priority": assignment["priority"]
        })

    # Events
    for event in load_events():

        date = event["date"]

        calendar.setdefault(date, []).append({
            "type": "Event",
            "title": event["title"]
        })

    # Notices
    for notice in load_notices():

        date = notice["date"]

        calendar.setdefault(date, []).append({
            "type": "Notice",
            "title": notice["title"]
        })

    # Competitions
    for competition in load_competitions():

        date = competition["date"]

        calendar.setdefault(date, []).append({
            "type": "Competition",
            "title": competition["title"]
        })

    # Library
    for book in load_library():

        date = book["return_date"]

        calendar.setdefault(date, []).append({
            "type": "Library",
            "title": f"Return {book['book']}"
        })

    # Convert dictionary to list
    calendar_list = []

    for date in sorted(calendar.keys()):

        calendar_list.append({

            "date": date,

            "items": calendar[date]

        })

    return calendar_list