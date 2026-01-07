const MARKET_API =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether,binancecoin&vs_currencies=usd";

const MY_API = "https://677bf18820824100c075027a.mockapi.io/assets";

const marketBody = document.getElementById("marketBody");
const portfolioList = document.getElementById("portfolioList");
const totalBalanceEl = document.getElementById("totalBalance");
const loader = document.getElementById("loader");

let prices = {};
let oldPrices = {};
let portfolio = [];


function showLoader(open) {
  if (open) loader.classList.remove("hidden");
  else loader.classList.add("hidden");
}


async function getMarket() {
  showLoader(true);

  const res = await fetch(MARKET_API);
  prices = await res.json();

  renderMarket();
  calculateTotal();
  showLoader(false);
}

function renderMarket() {
  marketBody.innerHTML = "";

  for (let coin in prices) {
    const price = prices[coin].usd;
    const oldPrice = oldPrices[coin];

    let priceClass = "";
    if (oldPrice) {
      if (price > oldPrice) priceClass = "price-up";
      else if (price < oldPrice) priceClass = "price-down";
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


async function getPortfolio() {
  const res = await fetch(MY_API);
  portfolio = await res.json();

  renderPortfolio();
  calculateTotal();
}


function renderPortfolio() {
  portfolioList.innerHTML = "";

  portfolio.forEach(item => {
    portfolioList.innerHTML += `
      <li>
        ${item.coinId} : ${item.amount}
        <button onclick="deleteAsset('${item.id}')">X</button>
      </li>
    `;
  });
}

function deleteAsset(id) {
  fetch(MY_API + "/" + id, { method: "DELETE" });
  getPortfolio();
}
function calculateTotal() {
  let total = 0;

  portfolio.forEach(item => {
    const price = prices[item.coinId]
      ? prices[item.coinId].usd
      : 0;

    total += item.amount * price;
  });

  totalBalanceEl.textContent = "$" + total.toFixed(2);
}

getMarket();
getPortfolio();
setInterval(getMarket, 10000);
