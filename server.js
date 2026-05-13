import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());

let lastGold = 0;

// 🔥 GOLD (proxy layer)
app.get("/gold", async (req, res) => {
  try {
    const response = await axios.get(
      "https://m.netdania.com/commodities/xauusd/idc"
    );

    const html = response.data;

    // استخراج سعر تقريبي (fallback-safe)
    const match = html.match(/([0-9]{3,5}\.?[0-9]*)/g);

    let price = match ? parseFloat(match[0]) : lastGold;

    lastGold = price;

    res.json({ price });
  } catch {
    res.json({ price: lastGold });
  }
});

// 💵 USD API
app.get("/usd", async (req, res) => {
  try {
    const r = await axios.get("https://open.er-api.com/v6/latest/USD");
    res.json({ price: r.data.rates.EGP });
  } catch {
    res.json({ price: 0 });
  }
});

app.listen(3000, () => console.log("🔥 Server running on port 3000"));