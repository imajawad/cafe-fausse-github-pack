from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import random

from .database import Base, engine, SessionLocal
from .models import Customer, Reservation

app = Flask(__name__)
CORS(app)
TOTAL_TABLES = 30

def init_db():
    Base.metadata.create_all(bind=engine)


@app.get("/")
def root():
    return {
        "ok": True,
        "service": "Café Fausse API",
        "try": ["/api/health", "/api/reservations/availability?time_slot=2025-09-10T19:00"]
    }

@app.route("/api/health")
def health():
    return {"ok": True}

@app.post("/api/newsletter/subscribe")
def subscribe():
    data = request.get_json(force=True)
    email = data.get("email")
    name = data.get("name") or ""
    phone = data.get("phone")

    if not email or "@" not in email:
        return jsonify({"error": "Please provide a valid email."}), 400

    with SessionLocal() as db:
        existing = db.query(Customer).filter(Customer.email == email).one_or_none()
        if existing:
            existing.newsletter_signup = True
            if name:  existing.name = name
            if phone: existing.phone = phone
            db.commit()
            return {"ok": True, "message": "You're subscribed!"}
        c = Customer(name=name or "Guest", email=email, phone=phone, newsletter_signup=True)
        db.add(c)
        db.commit()
        return {"ok": True, "message": "You're subscribed!"}

@app.get("/api/reservations/availability")
def availability():
    time_slot_str = request.args.get("time_slot")
    if not time_slot_str:
        return {"error": "time_slot required"}, 400
    try:
        ts = datetime.fromisoformat(time_slot_str)
    except Exception:
        return {"error": "time_slot must be ISO 8601 (YYYY-MM-DDTHH:MM)"}, 400

    with SessionLocal() as db:
        taken = db.query(Reservation).filter(Reservation.time_slot == ts).count()
        return {"available": max(0, TOTAL_TABLES - taken)}

@app.post("/api/reservations")
def create_reservation():
    data = request.get_json(force=True)
    required = ["time_slot", "guests", "name", "email"]
    if any(k not in data or not data[k] for k in required):
        return {"error": "Missing required fields."}, 400

    try:
        ts = datetime.fromisoformat(data["time_slot"])
    except Exception:
        return {"error": "time_slot must be ISO 8601 (YYYY-MM-DDTHH:MM)"}, 400

    guests = int(data.get("guests", 1))
    name = data["name"]
    email = data["email"]
    phone = data.get("phone")

    with SessionLocal() as db:
        customer = db.query(Customer).filter(Customer.email == email).one_or_none()
        if not customer:
            customer = Customer(name=name, email=email, phone=phone, newsletter_signup=False)
            db.add(customer)
            db.commit()
            db.refresh(customer)

        taken_tables = {r.table_number for r in db.query(Reservation).filter(Reservation.time_slot == ts).all()}
        available_tables = [i for i in range(1, TOTAL_TABLES + 1) if i not in taken_tables]

        if not available_tables:
            return {"ok": False, "message": "Sorry, that time slot is fully booked."}, 409

        table_number = random.choice(available_tables)

        r = Reservation(customer_id=customer.id, time_slot=ts, table_number=table_number)
        db.add(r)
        db.commit()
        db.refresh(r)

        return {"ok": True, "reservation": {
            "id": r.id,
            "time_slot": r.time_slot.isoformat(),
            "table_number": r.table_number,
            "customer": {"id": customer.id, "name": customer.name, "email": customer.email}
        }}

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--init-db", action="store_true", help="Create tables and exit")
    args = parser.parse_args()
    if args.init_db:
        init_db(); print("Tables created.")
    else:
        init_db(); app.run(host="0.0.0.0", port=5000, debug=True)
