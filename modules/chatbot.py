from modules.school_engine import generate_dashboard
from modules.gemini import ask_gemini


def chat(question):

    dashboard = generate_dashboard()

    return ask_gemini(dashboard, question)