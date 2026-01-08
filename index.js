const API =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether,binancecoin&vs_currencies=usd";

const marketBody = document.getElementById("marketBody");

let oldPrices = {};

async function getMarket() {
  const res = await fetch(API);
  const data = await res.json();

  marketBody.innerHTML = "";

  for (let coin in data) {
    let price = data[coin].usd;
    let oldPrice = oldPrices[coin];

    let priceClass = "";
    if (oldPrice) {
      if (price > oldPrice) priceClass = "price-up";
      if (price < oldPrice) priceClass = "price-down";
    }

    marketBody.innerHTML += `
      <tr>
        <td>${coin}</td>
        <td class="${priceClass}">$${price}</td>
      </tr>
    `;

    oldPrices[coin] = price;
  }
}


getMarket();


setInterval(getMarket, 10000);
