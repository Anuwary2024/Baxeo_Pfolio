import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

load_dotenv(Path(__file__).resolve().parent / ".env")

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

PROFILE = {
    "full_name": "BAKARI O. SEIPH",
    "professional_title": "Data Science Student & AI Developer",
    "location": "Dar es Salaam, Tanzania",
    "email": "mpilikenebakari31@gmail.com",
    "phone": "0686295025",
    "phone_whatsapp": "255686295025",
    "profile_image": "/profile-photo.png",
    "cv_url": "/cv-bakari-o-seiph.html",
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername",
    "instagram": "https://instagram.com/yourusername",
    "facebook": "https://facebook.com/yourusername",
    "bio": (
        "Passionate Data Science student focused on Artificial Intelligence, "
        "Machine Learning, Cloud Computing, and Full-Stack Development."
    ),
}

SKILLS = [
    {"name": "Python", "level": 90},
    {"name": "Machine Learning", "level": 85},
    {"name": "Artificial Intelligence", "level": 82},
    {"name": "Data Science", "level": 88},
    {"name": "React", "level": 80},
    {"name": "JavaScript", "level": 78},
    {"name": "Flask", "level": 75},
    {"name": "SQL", "level": 72},
    {"name": "Cloud Computing", "level": 70},
    {"name": "HTML", "level": 85},
    {"name": "CSS", "level": 82},
    {"name": "GitHub", "level": 88},
]

PROJECTS = [
    {
        "id": 1,
        "name": "CV Matching System",
        "description": (
            "Employability cluster analysis for the Tanzania labour market — "
            "ML classifies CVs into employability clusters with admin dashboard."
        ),
        "how_it_works": (
            "Upload or generate a CV → the model analyzes skills and experience → "
            "CVs are classified into employability clusters → results, reports, and "
            "career guidance are shown on the dashboard. Project Manager: Mr. Seiph O. Bakar."
        ),
        "image": "/projects/cv-clustering.png",
        "github": "https://github.com/yourusername/cv-clustering-system",
        "demo": "https://your-demo-link.com",
        "tags": ["Python", "ML", "NLP"],
    },
    {
        "id": 2,
        "name": "Event Ticketing System",
        "description": "Full-stack web application for online event ticket management.",
        "how_it_works": (
            "Organizers create events and set seat tiers → users browse and pay online → "
            "tickets are issued with unique QR codes → staff scan QR at entry for "
            "real-time attendance tracking."
        ),
        "image": "/projects/event-ticketing.jpg",
        "github": "https://github.com/yourusername/event-ticketing-system",
        "demo": "https://your-demo-link.com",
        "tags": ["React", "Flask", "SQL"],
    },
    {
        "id": 3,
        "name": "Hospital Management Dashboard",
        "description": "Medical records and appointment management dashboard system.",
        "how_it_works": (
            "Staff register patients and book appointments → doctors update records "
            "and prescriptions → admin dashboard shows bed occupancy, queues, and "
            "reports for hospital operations."
        ),
        "image": "/projects/hospital-dashboard.jpg",
        "github": "https://github.com/yourusername/hospital-system",
        "demo": "https://your-demo-link.com",
        "tags": ["Dashboard", "Healthcare", "Full-Stack"],
    },
]

QUALIFICATIONS = [
    {
        "degree": "Bachelor of Science in Data Science",
        "institution": "University (In Progress)",
        "period": "2022 – Present",
        "description": "Focus on AI, machine learning, statistics, and data-driven problem solving.",
        "certificate_url": None,
    },
    {
        "degree": "HTML — IBM Cognitive Class",
        "institution": "IBM Skills Network (Cognitive Class)",
        "period": "2026",
        "description": "HTML fundamentals and web development certification via IBM Cognitive Class.",
        "certificate_url": "/certificates/html-ibm-cognitive-class.pdf",
    },
    {
        "degree": "IBM Cognitive Class — Learning Achievements",
        "institution": "IBM Skills Network (Cognitive Class)",
        "period": "2026",
        "description": "Completed learning pathways and achievements on the Cognitive Class platform.",
        "certificate_url": "/certificates/ibm-cognitive-class-learning.pdf",
    },
]

EXPERIENCE = [
    {
        "role": "Field Placement — Medical Records Department",
        "company": "St. Benedict Ndanda Referral Hospital",
        "period": "2 Months",
        "description": (
            "Practical training in medical records management, patient file "
            "organisation, data handling, and hospital administrative workflows."
        ),
    },
    {
        "role": "AI & Data Science Projects",
        "company": "Personal & Academic",
        "period": "2023 – Present",
        "description": (
            "Built ML pipelines, NLP systems, and full-stack applications "
            "including CV matching and event management platforms."
        ),
    },
    {
        "role": "Full-Stack Developer",
        "company": "Freelance / Learning",
        "period": "2024 – Present",
        "description": (
            "Developed React and Flask applications with REST APIs and "
            "deployed projects to cloud platforms."
        ),
    },
]

CONTACT_MESSAGES = []


@app.route("/")
def health():
    return jsonify({"status": "ok", "message": "Bakari Mpilikene Portfolio API"})


@app.route("/api/profile", methods=["GET"])
def get_profile():
    return jsonify({"profile": PROFILE, "skills": SKILLS})


@app.route("/api/projects", methods=["GET"])
def get_projects():
    return jsonify({"projects": PROJECTS})


@app.route("/api/qualifications", methods=["GET"])
def get_qualifications():
    return jsonify({"qualifications": QUALIFICATIONS})


@app.route("/api/experience", methods=["GET"])
def get_experience():
    return jsonify({"experience": EXPERIENCE})


@app.route("/api/contact", methods=["POST"])
def post_contact():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify({"success": False, "error": "Name, email, and message are required."}), 400

    entry = {"name": name, "email": email, "message": message}
    CONTACT_MESSAGES.append(entry)
    return jsonify({"success": True, "message": "Thank you! Your message has been received."})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=os.environ.get("FLASK_ENV") == "development")
