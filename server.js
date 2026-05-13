import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());

// 💰 GOLD (Real working API)
app.get("/gold", async (req, res) => {
  try {
    const r = await axios.get("https://api.metals.live/v1/spot/gold");

    const price = r.data[0][1]; // أهم سطر

    res.json({ price });
  } catch (e) {
    res.json({ price: 0 });
  }
});

// 💵 USD / EGP
app.get("/usd", async (req, res) => {
  try {
    const r = await axios.get("https://open.er-api.com/v6/latest/USD");

    res.json({ price: r.data.rates.EGP });
  } catch (e) {
    res.json({ price: 0 });
  }
});

app.listen(3000, () => console.log("Server running"));