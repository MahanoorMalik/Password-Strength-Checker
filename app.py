"""Password Strength Checker - Flask backend.

Run:  python app.py   ->  http://127.0.0.1:8000
"""
import os

import joblib
from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model")

# Dono files joblib se save hui hain, isliye joblib.load use hota hai.
model = joblib.load(os.path.join(MODEL_DIR, "password_model.pkl"))
vectorizer = joblib.load(os.path.join(MODEL_DIR, "tfidf_vectorizer.pkl"))

LABELS = {0: "Weak", 1: "Medium", 2: "Strong"}

# Training data mein 8 se chhota har password class 0 (Weak) hai, lekin model
# aise ~27% passwords ko Medium bata deta hai (jaise "123456"). Is rule ko band
# karna ho to MIN_LENGTH = 0 kar dein.
MIN_LENGTH = 8
MAX_LENGTH = 256

app = Flask(__name__, static_folder="static", static_url_path="/static")


@app.get("/")
def index():
    return send_from_directory(app.static_folder, "index.html")


@app.post("/api/predict")
def predict():
    data = request.get_json(silent=True) or {}
    password = data.get("password")

    if not isinstance(password, str) or password == "":
        return jsonify(error="Send a non-empty 'password' field."), 400
    if len(password) > MAX_LENGTH:
        return jsonify(error=f"Password is longer than {MAX_LENGTH} characters."), 400

    proba = model.predict_proba(vectorizer.transform([password]))[0]
    level = int(model.classes_[proba.argmax()])
    source = "model"

    if len(password) < MIN_LENGTH:
        level, source = 0, "rule"

    return jsonify(
        level=level,
        label=LABELS[level],
        source=source,  # "model" ya "rule" (length rule)
        confidence=round(float(proba.max()), 3),
    )


if __name__ == "__main__":
    # Password kabhi log/save nahi hota; POST body Flask log mein nahi aata.
    app.run(host="127.0.0.1", port=8000, debug=True)
