import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
const PORT = process.env.PORT || 3001;

// ✅ Quotes API
app.get("/api/quote", (req, res) => {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Don’t watch the clock; do what it does. Keep going.",
    "You are stronger than you think."
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  console.log("✅ Sent quote:", randomQuote);
  res.json({ quote: randomQuote });
});

// ✅ Weather API with full fallback
app.get("/api/weather", async (req, res) => {
  try {
    const city = "London";
    const apiKey = process.env.WEATHER_API_KEY;
    console.log("🌦️ Fetching weather with API key:", apiKey);

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
      { timeout: 5000 }
    );

    const data = response.data;
    return res.json({
      city: data.name,
      temperature: data.main.temp,
      condition: data.weather[0].description
    });
  } catch (error) {
    console.error("❌ Weather API failed — returning mock data:", error.message);
    return res.json({
      city: "London",
      temperature: 27,
      condition: "Sunny (mock)"
    });
  }
});

// ✅ Currency API with full fallback
app.get("/api/currency", async (req, res) => {
  const amount = parseFloat(req.query.amount) || 1;
  try {
    const response = await axios.get("https://open.er-api.com/v6/latest/INR", { timeout: 5000 });
    const rates = response.data?.rates;

    if (!rates?.USD || !rates?.EUR) throw new Error("Invalid currency data");

    return res.json({
      usd: (amount * rates.USD).toFixed(2),
      eur: (amount * rates.EUR).toFixed(2)
    });
  } catch (error) {
    console.error("❌ Currency API failed — returning mock data:", error.message);
    return res.json({
      usd: (amount * 0.012).toFixed(2), // mock INR→USD
      eur: (amount * 0.011).toFixed(2)  // mock INR→EUR
    });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
