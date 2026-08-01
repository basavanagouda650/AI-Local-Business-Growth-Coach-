import os
import json
import re
from datetime import datetime
from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from . import db
from .models import User, Business, Audit, Competitor, Review, MarketingReport, ChatMessage

bp = Blueprint("main", __name__)


def _json_text(value):
    if isinstance(value, str):
        try:
            return json.loads(value)
        except Exception:
            return value
    return value


@bp.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@bp.route("/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    if not name or not email or not password:
        return jsonify({"error": "Name, email, and password are required"}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already exists"}), 400
    user = User(name=name, email=email, password=generate_password_hash(password))
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": {"id": user.id, "name": user.name, "email": user.email}}), 201


@bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({"error": "Invalid credentials"}), 401
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": {"id": user.id, "name": user.name, "email": user.email}})


@bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    return jsonify({"user": {"id": user.id, "name": user.name, "email": user.email}})


@bp.route("/business", methods=["POST", "GET"])
@jwt_required()
def business():
    user_id = int(get_jwt_identity())
    if request.method == "POST":
        data = request.get_json() or {}
        business = Business(user_id=user_id, **{k: data.get(k) for k in [
            "business_name", "category", "description", "phone", "email", "website",
            "address", "city", "state", "country", "google_business_link", "facebook", "instagram", "working_hours"
        ]})
        db.session.add(business)
        db.session.commit()
        return jsonify({"business": business.__dict__})
    businesses = Business.query.filter_by(user_id=user_id).all()
    return jsonify({"businesses": [b.__dict__ for b in businesses]})


@bp.route("/business/<int:business_id>", methods=["PUT"])
@jwt_required()
def update_business(business_id):
    user_id = int(get_jwt_identity())
    business = Business.query.filter_by(id=business_id, user_id=user_id).first_or_404()
    data = request.get_json() or {}
    for field in ["business_name", "category", "description", "phone", "email", "website", "address", "city", "state", "country", "google_business_link", "facebook", "instagram", "working_hours"]:
        if field in data:
            setattr(business, field, data[field])
    db.session.commit()
    return jsonify({"business": business.__dict__})


@bp.route("/analyze", methods=["POST"])
@jwt_required()
def analyze():
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}
    business = Business.query.filter_by(user_id=user_id).order_by(Business.id.desc()).first()
    if not business:
        return jsonify({"error": "Create a business profile first"}), 400

    prompt = f"You are an expert local business growth consultant. Analyze this business and return valid JSON with keys: summary, strengths, weaknesses, seo_suggestions, maps_optimization, social_strategy, marketing_strategy, retention_strategy, pricing_suggestions, action_plan_30, roadmap_90, estimated_growth. Business details: {json.dumps(data)}"

    gemini_api_key = os.getenv("GEMINI_API_KEY")
    if gemini_api_key:
        try:
            import requests
            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={gemini_api_key}"
            payload = {"contents": [{"parts": [{"text": prompt}]}]}
            response = requests.post(url, json=payload, timeout=60)
            response.raise_for_status()
            result = response.json()
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            text = text.replace("```json", "").replace("```", "")
            parsed = json.loads(text)
        except Exception:
            parsed = {
                "summary": "AI analysis is available with Gemini API configured.",
                "strengths": "Strong local presence and customer loyalty.",
                "weaknesses": "Needs better local SEO and review generation.",
                "seo_suggestions": "Optimize your Google Business Profile and local keywords.",
                "maps_optimization": "Add accurate business details, photos, and frequent updates.",
                "social_strategy": "Post consistently with local offers and customer stories.",
                "marketing_strategy": "Use campaigns focused on nearby residents and referral partners.",
                "retention_strategy": "Launch loyalty rewards and follow-up offers.",
                "pricing_suggestions": "Bundle services and introduce seasonal offers.",
                "action_plan_30": "Week 1: update profile; Week 2: gather reviews; Week 3: launch offers; Week 4: measure results.",
                "roadmap_90": "Focus on local SEO, community partnerships, and repeat-purchase campaigns.",
                "estimated_growth": "+18% revenue growth in 90 days"
            }
    else:
        parsed = {
            "summary": "AI analysis is available with Gemini API configured.",
            "strengths": "Strong local presence and customer loyalty.",
            "weaknesses": "Needs better local SEO and review generation.",
            "seo_suggestions": "Optimize your Google Business Profile and local keywords.",
            "maps_optimization": "Add accurate business details, photos, and frequent updates.",
            "social_strategy": "Post consistently with local offers and customer stories.",
            "marketing_strategy": "Use campaigns focused on nearby residents and referral partners.",
            "retention_strategy": "Launch loyalty rewards and follow-up offers.",
            "pricing_suggestions": "Bundle services and introduce seasonal offers.",
            "action_plan_30": "Week 1: update profile; Week 2: gather reviews; Week 3: launch offers; Week 4: measure results.",
            "roadmap_90": "Focus on local SEO, community partnerships, and repeat-purchase campaigns.",
            "estimated_growth": "+18% revenue growth in 90 days"
        }

    audit = Audit(
        user_id=user_id,
        business_id=business.id,
        summary=parsed.get("summary", ""),
        strengths=parsed.get("strengths", ""),
        weaknesses=parsed.get("weaknesses", ""),
        seo_suggestions=parsed.get("seo_suggestions", ""),
        maps_optimization=parsed.get("maps_optimization", ""),
        social_strategy=parsed.get("social_strategy", ""),
        marketing_strategy=parsed.get("marketing_strategy", ""),
        retention_strategy=parsed.get("retention_strategy", ""),
        pricing_suggestions=parsed.get("pricing_suggestions", ""),
        action_plan_30=parsed.get("action_plan_30", ""),
        roadmap_90=parsed.get("roadmap_90", ""),
        estimated_growth=parsed.get("estimated_growth", "")
    )
    db.session.add(audit)
    db.session.commit()
    return jsonify({"audit": parsed})


@bp.route("/competitors", methods=["GET", "POST"])
@jwt_required()
def competitors():
    user_id = int(get_jwt_identity())
    if request.method == "POST":
        data = request.get_json() or {}
        comp = Competitor(user_id=user_id, name=data.get("name", ""), rating=data.get("rating"), reviews=data.get("reviews"), services=data.get("services"), marketing=data.get("marketing"))
        db.session.add(comp)
        db.session.commit()
        return jsonify({"competitor": comp.__dict__})
    comps = Competitor.query.filter_by(user_id=user_id).all()
    return jsonify({"competitors": [c.__dict__ for c in comps]})


@bp.route("/reviews", methods=["POST", "GET"])
@jwt_required()
def reviews():
    user_id = int(get_jwt_identity())
    if request.method == "POST":
        data = request.get_json() or {}
        content = data.get("content", "")
        review = Review(user_id=user_id, content=content)
        db.session.add(review)
        db.session.commit()
        return jsonify({"review": review.__dict__})
    revs = Review.query.filter_by(user_id=user_id).all()
    return jsonify({"reviews": [r.__dict__ for r in revs]})


@bp.route("/marketing", methods=["POST"])
@jwt_required()
def marketing():
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}
    prompt = data.get("prompt", "")
    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400
    report_type = data.get("type", "marketing")
    content = f"Generated marketing idea for {report_type}: {prompt}"
    report = MarketingReport(user_id=user_id, report_type=report_type, content=content)
    db.session.add(report)
    db.session.commit()
    return jsonify({"report": report.__dict__})


@bp.route("/chat", methods=["POST", "GET"])
@jwt_required()
def chat():
    user_id = int(get_jwt_identity())
    if request.method == "POST":
        data = request.get_json() or {}
        prompt = data.get("message", "")
        if not prompt:
            return jsonify({"error": "Message is required"}), 400
        response = f"AI Coach: {prompt} can be improved by focusing on local SEO, community engagement, and referral campaigns."
        msg = ChatMessage(user_id=user_id, role="user", content=prompt)
        reply = ChatMessage(user_id=user_id, role="assistant", content=response)
        db.session.add(msg)
        db.session.add(reply)
        db.session.commit()
        return jsonify({"reply": response})
    history = ChatMessage.query.filter_by(user_id=user_id).all()
    return jsonify({"history": [h.__dict__ for h in history]})


@bp.route("/reports", methods=["GET"])
@jwt_required()
def reports():
    user_id = int(get_jwt_identity())
    audits = Audit.query.filter_by(user_id=user_id).all()
    return jsonify({"reports": [a.__dict__ for a in audits]})


@bp.route("/admin", methods=["GET"])
@jwt_required()
def admin():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user or user.email != "admin@example.com":
        return jsonify({"error": "Unauthorized"}), 403
    return jsonify({
        "users": User.query.count(),
        "businesses": Business.query.count(),
        "reports_generated": Audit.query.count(),
        "ai_requests": ChatMessage.query.count() + MarketingReport.query.count(),
        "analytics": {"audits": Audit.query.count(), "competitors": Competitor.query.count(), "reviews": Review.query.count()}
    })
