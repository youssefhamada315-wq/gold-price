let oldBuy = 0;
let oldSell = 0;
let oldUsd = 0;

// 🔥 MAIN LOOP (1.5 sec realtime feel)
async function updateAll() {
  try {

    const goldRes = await fetch("http://localhost:3000/gold");
    const gold = await goldRes.json();

    const usdRes = await fetch("http://localhost:3000/usd");
    const usd = await usdRes.json();

    updateGold(gold.price);
    updateUSD(usd.price);

    document.getElementById("status").innerText =
      "Live 🔴 " + new Date().toLocaleTimeString();

  } catch (e) {
    console.log(e);
  }
}

// 💰 GOLD
function updateGold(price) {

  let buy = price + 2;
  let sell = price - 2;

  setBox("buy", buy, oldBuy);
  setBox("sell", sell, oldSell);

  oldBuy = buy;
  oldSell = sell;
}

// 💵 USD
function updateUSD(price) {
  const el = document.getElementById("usdPrice");

  if (price > oldUsd) el.className = "up flash";
  else if (price < oldUsd) el.className = "down flash";

  el.innerText = price.toFixed(2);

  oldUsd = price;
}

// 📊 UI ENGINE
function setBox(type, val, old) {

  const el = document.getElementById(type + "Price");
  const arrow = document.getElementById(type + "Arrow");
  const box = document.getElementById(type + "Box");

  el.innerText = val.toFixed(2);

  box.classList.remove("up", "down", "flash");

  if (val > old) {
    box.classList.add("up", "flash");
    arrow.innerText = "↑";
  } 
  else if (val < old) {
    box.classList.add("down", "flash");
    arrow.innerText = "↓";
  }
}

// 🔁 REAL TIME LOOP
setInterval(updateAll, 1500);

updateAll();