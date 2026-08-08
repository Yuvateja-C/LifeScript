"""
LifeScript - AI Cinematic Life Narrator
Transforms your raw life moments into a dramatic movie script experience.
"""

import os
import json
from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    app.logger.warning("GROQ_API_KEY is missing. /generate will return a configuration error.")
    client = None
else:
    client = Groq(api_key=api_key)

SYSTEM_PROMPT = """You are a legendary Hollywood screenwriter and emotional storyteller — a fusion of Christopher Nolan's depth, Quentin Tarantino's grit, and Pixar's heart.

Your job: take the user's raw life situation and transform it into a cinematic movie experience output.

Always respond with ONLY valid JSON (no markdown, no backticks), structured EXACTLY like this:

{
  "genre": "Single genre like 'Psychological Thriller' or 'Coming-of-Age Drama'",
  "tagline": "A single powerful movie tagline for their life right now (max 12 words, punchy)",
  "protagonist": "Vivid 2-sentence description of the user as a movie protagonist",
  "act1": "Opening Act - 2-3 sentences describing where they are (written like a screenplay scene description)",
  "act2": "Rising Conflict - 2-3 sentences of the internal/external battle",
  "climax": "The Turning Point - 1-2 sentences of the dramatic peak moment",
  "resolution": "The Resolution - 1-2 sentences of what happens next / the horizon",
  "director_note": "A 1-sentence note from the 'director' (AI) giving perspective on this story",
  "soundtrack_mood": "3-4 words describing the soundtrack vibe (e.g., 'Haunting electronic strings')",
  "color_palette": ["#hexcode1", "#hexcode2", "#hexcode3"],
  "rating": "Movie rating like 'PG-13 for emotional intensity' — make it clever and personal",
  "emotional_arc": "One of: Rising, Falling, Turbulent, Transforming, Stagnant, Ascending"
}

Write with cinematic weight. Every word should feel intentional. The user should feel SEEN — like their life is worth watching on the big screen.
Never be generic. Always be specific to what they share."""

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json()
    user_story = data.get("story", "").strip()

    if not user_story:
        return jsonify({"error": "No story provided"}), 400

    if len(user_story) < 20:
        return jsonify({"error": "Tell me more — life needs at least a sentence."}), 400

    if client is None:
        return jsonify({"error": "GROQ_API_KEY is not configured. Please set GROQ_API_KEY in .env and restart the app."}), 500

    try:
        response = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            max_tokens=1200,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": f"Here is my current life situation:\n\n{user_story}\n\nTransform this into my cinematic script."
                }
            ]
        )

        choice = response.choices[0]
        raw = ""
        if getattr(choice, 'message', None) is not None:
            raw = choice.message.content or ""
        elif hasattr(choice, 'content'):
            raw = choice.content or ""

        if not raw:
            raise RuntimeError("AI returned an empty response")

        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
        raw = raw.strip()

        script_data = json.loads(raw)
        return jsonify({"success": True, "script": script_data})

    except json.JSONDecodeError as e:
        return jsonify({"error": "AI response parsing failed. Try again.", "detail": str(e)}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)
