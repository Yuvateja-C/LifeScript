# 🎬 LifeScript — Your Life, Cinematically Narrated by AI

> *"What if your life had a movie script? What if AI could write it?"*

LifeScript is an **emotionally intelligent web app** that transforms your raw life moments — the chaos, the ambition, the heartbreak — into a **cinematic movie script experience**, narrated by AI in the style of legendary Hollywood directors.

![LifeScript Demo](https://img.shields.io/badge/Built%20with-Claude%20AI-gold?style=flat-square) ![Python](https://img.shields.io/badge/Python-3.10+-blue?style=flat-square) ![Flask](https://img.shields.io/badge/Flask-3.0-black?style=flat-square)

---

## ✨ What It Does

1. You write your current life situation in plain text (3-4 sentences is enough)
2. AI analyzes the emotional arc, themes, and narrative structure
3. It generates a **full cinematic script** including:
   - **Movie Genre** of your life right now
   - **Dramatic Tagline** that captures your essence
   - **3-Act Structure** — where you are, what's at stake, what's next
   - **Director's Note** — a piece of perspective from the AI
   - **Emotional Arc Visualization**
   - **Cinematic Color Palette** of your current life

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- GROQ API key (add it to `.env` as `GROQ_API_KEY`)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/lifescript.git
cd lifescript

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Set up environment
cp .env.example .env
# Edit .env and add your GROQ_API_KEY
# Do not commit your .env file to source control.

# 5. Run
python app.py
```

Open `http://localhost:5000` in your browser.

---

## 🧠 AI Architecture

- **Model**: openai/gpt-oss-20b via Groq API (key read from `GROQ_API_KEY`)
- **Prompt Engineering**: Structured JSON output prompting with cinematic persona injection
- **Intelligence**: Emotional arc detection, narrative structure analysis, genre classification, color theory mapping
- **Zero storage**: No user data is ever saved

---

## 📁 Project Structure

```
lifescript/
├── app.py                  # Flask backend + AI orchestration
├── templates/
│   └── index.html          # Single-page cinematic UI
├── static/
│   ├── css/
│   │   └── style.css       # Dark cinematic theme
│   └── js/
│       └── main.js         # Typewriter effects + interactions
├── requirements.txt
├── .env.example
└── README.md
```

---

## 🎥 Tech Stack

| Layer | Tech |
|-------|------|
| Backend | Python + Flask |
| AI | Groq Chat (openai/gpt-oss-20b) |
| Frontend | Vanilla HTML/CSS/JS |
| Typography | Playfair Display + Courier Prime |
| Design | Film grain overlay, clapperboard animation, typewriter effect |

---

## 💡 Why This Is Different

This isn't a chatbot. It's not a journal app. It's an **emotional mirror with cinematic intelligence** — designed to make you feel that your life, however messy or chaotic, is a story worth telling.

Built as a portfolio project to demonstrate prompt engineering, API integration, and emotionally-driven UX design.

---

## 🔒 Privacy

Your story is processed in real-time and **never stored** anywhere. Each session is completely ephemeral.

---

*Made with intent. Powered by Claude. Felt by humans.*
