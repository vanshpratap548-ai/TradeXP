from fastapi import FastAPI
# Yahan PaperTrade-India library import hogi (jaise uski documentation mein diya ho)

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Antigravity/TradeXP Backend is Live!"}

@app.get("/api/buy")
def buy_order(stock: str, qty: int, price: float):
    # Future step: PaperTrade-India ka use karke brokerage aur tax calculate karein
    total_value = qty * price
    # Dummy calculation for now
    return {
        "status": "Order Successful",
        "stock": stock,
        "quantity": qty,
        "total_amount_deducted": total_value
    }
    