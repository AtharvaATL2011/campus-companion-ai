import os
from google import genai

# Read the correct environment variable
API_KEY = os.getenv("GOOGLE_API_KEY")

if not API_KEY:
    print("❌ GOOGLE_API_KEY not found.")
    exit()

client = genai.Client(api_key=API_KEY)

try:
    response = client.models.generate_content(
        model="gemini-flash-latest",
        contents="Introduce yourself as Campus Companion AI in one sentence."
    )

    print("\n✅ Gemini Connected Successfully!\n")
    print(response.text)

except Exception as e:
    print("\n❌ Gemini Error\n")
    print(e)