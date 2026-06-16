from flask import Flask, render_template, jsonify, request
import yfinance as yf
import requests
import os
from google import genai

app = Flask(__name__)

client = genai.Client(
    api_key=os.getenv("GENAI_API_KEY")       
)

stocks = ["NVDA","AAPL","MSFT","GOOGL","AMZN"]


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/stocks")
def get_stocks():

    data=[]

    for s in stocks:

        stock = yf.Ticker(s)
        info = stock.info

        history = stock.history(
            period="1mo",
            interval="1d"
        )
        if history.empty:
            continue


        data.append({
            "symbol": s,
            "name": info.get("shortName"),
            "price": info.get("currentPrice"),
            "dates": [
                str(x.date()) for x in history.index
            ],
            "prices": history["Close"].tolist()
        })

    return jsonify(data)



@app.route("/api/crypto")
def crypto():

    coins = [
        "bitcoin",
        "ethereum",
        "solana"
    ]

    result={}

    for coin in coins:

        url=f"https://api.coingecko.com/api/v3/coins/{coin}/market_chart?vs_currency=usd&days=30"

        data=requests.get(url).json()

        result[coin]={
            "prices":[
                x[1] for x in data["prices"]
            ]
        }

    return jsonify(result)



@app.route("/api/ask", methods=["POST"])
def ask():

    question=request.json["question"]

    answer=client.models.generate_content(
        model="gemini-2.5-flash",
        contents=question
    )

    return jsonify({
        "answer":answer.text
    })


if __name__=="__main__":
    app.run(debug=True)