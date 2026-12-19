import os
import re
import time

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import text
from sqlalchemy.exc import OperationalError

load_dotenv()

db = SQLAlchemy()

PROFILE = {
    "name": "Benjeddou Israa",
    "location": "La Petite Ariana, Tunisie",
    "email": "israa.benjeddou@sesame.com.tn",
    "phone": "28089413",
    "about": "Étudiante en 1re année du cycle d’ingénieur à l’Université Sesame et titulaire d’une licence en Business Computing de l’ITBS. Mes stages m’ont permis de travailler sur la Business Intelligence, l’intégration et l’analyse de données, ainsi que sur l’intelligence artificielle appliquée, de la détection d’anomalies au NLP.",
    "skills": [
        "Power BI",
        "SQL",
        "MySQL",
        "Python",
        "Talend",
        "Data Analysis",
        "Machine Learning",
        "NLP",
        "React",
        "Flask",
        "MongoDB",
        "HTML",
        "CSS",
        "JavaScript",
        "Git",
    ],
    "experiences": [
        {
            "title": "Stagiaire PFE – Business Intelligence & Intelligence Artificielle",
            "organization": "GONSER GROUP (GTT Gonser Textile Treatment)",
            "topic": "BI / IA · données industrielles",
            "description": [
                "Développement d’une plateforme de Business Intelligence pour l’analyse de données industrielles.",
                "Conception d’un Data Warehouse sous MySQL et développement des processus ETL avec Talend Open Studio.",
                "Création de tableaux de bord décisionnels avec Power BI.",
                "Développement d’un module de détection d’anomalies basé sur le Machine Learning et d’un assistant intelligent intégré à la plateforme.",
            ],
            "technologies": ["Python", "Talend", "MySQL", "Power BI", "React", "Flask", "MongoDB"],
        },
        {
            "title": "Stagiaire BI & IA – Analyse de données médicales",
            "organization": "Capmedis",
            "topic": "Analyse de données médicales",
            "period": "Février 2026 – Mai 2026",
            "description": [
                "Analyse et traitement de données médicales afin d’extraire des informations utiles à l’aide à la décision.",
                "Développement de scripts Python pour le nettoyage, la transformation et l’analyse des données.",
                "Conception de tableaux de bord interactifs avec Power BI pour le suivi des indicateurs clés.",
            ],
            "technologies": ["Python", "SQL", "Power BI"],
        },
        {
            "title": "Stagiaire BI & Data Analytics",
            "organization": "Focus Corporation",
            "topic": "API REST · aide à la décision",
            "period": "Juin 2025 – Août 2025",
            "description": [
                "Développement d’API REST avec Flask pour assurer la communication entre les applications et les sources de données.",
                "Participation à la mise en place d’une solution décisionnelle basée sur la BI et la Data Analytics.",
            ],
            "technologies": ["Python", "SQL", "Power BI", "Flask", "HTML", "CSS", "JavaScript", "Git"],
        },
        {
            "title": "Stagiaire IA & Business Intelligence",
            "organization": "Key Software",
            "topic": "Intelligence artificielle & NLP",
            "location": "Tunisie",
            "arrangement": "Télétravail",
            "period": "Juin 2024 – Août 2024",
            "description": [
                "Développement et expérimentation de modèles de traitement automatique du langage naturel pour l’analyse de données textuelles.",
                "Prétraitement, nettoyage et analyse des données pour améliorer les informations exploitées par les modèles.",
                "Participation à la conception de solutions d’IA et de Machine Learning, puis tests et évaluation des modèles.",
            ],
            "technologies": ["Python", "Machine Learning", "NLP", "Data Analysis", "Git"],
        },
    ],
    "project": {
        "title": "Plateforme de Business Intelligence & IA",
        "organization": "GONSER GROUP",
        "topic": "Analyse de données industrielles",
        "description": [
            "Conception d’une plateforme pour analyser les données industrielles et soutenir la prise de décision.",
            "Modélisation d’un Data Warehouse sous MySQL et intégration des données avec des processus ETL Talend.",
            "Réalisation de tableaux de bord Power BI, d’un module de détection d’anomalies par Machine Learning et d’un assistant intelligent intégré.",
        ],
        "technologies": ["Python", "Talend", "MySQL", "Power BI", "React", "Flask", "MongoDB"],
        "label": "Projet de fin d’études",
    },
    "education": [
        {
            "title": "Cycle d’ingénieur – 1re année",
            "institution": "Université Sesame",
            "period": "2026 – Présent",
            "description": "Première année du cycle d’ingénieur à l’Université Sesame.",
        },
        {
            "title": "Licence en Business Computing",
            "institution": "IT Business School (ITBS)",
            "description": "Projet de fin d’études : conception et développement d’une plateforme de Business Intelligence intégrant des modules d’Intelligence Artificielle.",
        },
        {
            "title": "Data Integration & ETL avec Talend",
            "institution": "Edureka / Coursera",
            "description": "Formation à l’intégration de données, aux processus ETL et à la conception de pipelines pour les environnements décisionnels.",
        },
        {
            "title": "Database Design",
            "institution": "Certification / examen final",
            "description": "Évaluation finale des connaissances en conception de bases de données.",
        },
        {
            "title": "Oracle Certified Foundations Associate",
            "institution": "Certification Oracle",
            "description": "Certification Oracle validant un socle de connaissances fondamentales sur les technologies Oracle.",
        },
    ],
}


class ContactMessage(db.Model):
    __tablename__ = "contact_messages"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(254), nullable=False)
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, server_default=db.func.current_timestamp())


class PortfolioContent(db.Model):
    __tablename__ = "portfolio_content"

    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.JSON, nullable=False)


def initialize_database():
    db.create_all()
    if db.session.get(PortfolioContent, 1) is None:
        db.session.add(PortfolioContent(id=1, content=PROFILE))
        db.session.commit()


def create_app():
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://portfolio:local_dev_only_change_me@127.0.0.1:3306/portfolio?charset=utf8mb4",
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    db.init_app(app)

    origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
    CORS(app, resources={r"/api/*": {"origins": [origin.strip() for origin in origins]}})

    @app.get("/api/health")
    def health():
        try:
            db.session.execute(text("SELECT 1"))
            return jsonify({"status": "ok", "database": "connected"}), 200
        except OperationalError:
            return jsonify({"status": "unavailable", "database": "disconnected"}), 503

    @app.get("/api/profile")
    def profile():
        content = db.session.get(PortfolioContent, 1)
        if content is None:
            return jsonify({"error": "Le contenu du portfolio n’est pas initialisé."}), 503
        return jsonify(content.content)

    @app.post("/api/contact")
    def contact():
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict):
            return jsonify({"error": "Le formulaire doit être envoyé au format JSON."}), 400

        name = payload.get("name")
        email = payload.get("email")
        message = payload.get("message")
        if not all(isinstance(value, str) for value in (name, email, message)):
            return jsonify({"error": "Veuillez renseigner votre nom, votre e-mail et votre message."}), 400

        name, email, message = name.strip(), email.strip(), message.strip()
        if not name or len(name) > 120:
            return jsonify({"error": "Le nom est obligatoire (120 caractères maximum)."}), 400
        if len(email) > 254 or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
            return jsonify({"error": "Veuillez saisir une adresse e-mail valide."}), 400
        if len(message) < 10 or len(message) > 5000:
            return jsonify({"error": "Le message doit contenir entre 10 et 5 000 caractères."}), 400

        db.session.add(ContactMessage(name=name, email=email, message=message))
        db.session.commit()
        return jsonify({"message": "Merci pour votre message. Il a bien été enregistré."}), 201

    return app


app = create_app()

if __name__ == "__main__":
    retries = int(os.getenv("DB_CONNECT_RETRIES", "30"))
    for attempt in range(retries):
        try:
            with app.app_context():
                initialize_database()
                db.session.execute(text("SELECT 1"))
            break
        except OperationalError:
            if attempt == retries - 1:
                raise
            time.sleep(2)
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")), debug=False)
