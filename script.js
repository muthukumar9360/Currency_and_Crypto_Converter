const FIAT_API = "https://api.exchangerate-api.com/v4/latest/";
const CRYPTO_API =
  "https://api.coingecko.com/api/v3/simple/price?ids=&vs_currencies=";

// elements
const tabCurrency = document.getElementById("tab-currency");
const tabCrypto = document.getElementById("tab-crypto");
const currencySection = document.getElementById("currency-section");
const cryptoSection = document.getElementById("crypto-section");
const amount = document.getElementById("amount");

// flag selects
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");

// crypto selects
const fromCrypto = document.getElementById("from-crypto");
const toCrypto = document.getElementById("to-crypto");

const currencyResult = document.getElementById("currency-result");
const cryptoResult = document.getElementById("crypto-result");
const updatedTime = document.getElementById("updated-time");
const top5List = document.getElementById("currency-top5");

// populate fiat dropdowns
for (let c in countryList) {
  fromCurrency.append(new Option(c, c));
  toCurrency.append(new Option(c, c));
}

fromCurrency.value = "INR";
toCurrency.value = "USD";

// update flag function
function updateFlag(select, imgId) {
  document.getElementById(imgId).src =
    `https://flagsapi.com/${countryList[select.value]}/flat/64.png`;
}

fromCurrency.addEventListener("change", () => updateFlag(fromCurrency, "from-flag"));
toCurrency.addEventListener("change", () => updateFlag(toCurrency, "to-flag"));

// populate crypto dropdowns
for (let c in cryptoList) {
  fromCrypto.append(new Option(c, c));
  toCrypto.append(new Option(c, c));
}

fromCrypto.value = "BTC";
toCrypto.value = "ETH";

// tab switching
tabCurrency.onclick = () => {
  tabCurrency.classList.add("active");
  tabCrypto.classList.remove("active");
  currencySection.classList.remove("hidden");
  cryptoSection.classList.add("hidden");
};

tabCrypto.onclick = () => {
  tabCrypto.classList.add("active");
  tabCurrency.classList.remove("active");
  cryptoSection.classList.remove("hidden");
  currencySection.classList.add("hidden");
};

// swap currency
document.getElementById("swap-currency").onclick = () => {
  [fromCurrency.value, toCurrency.value] = [toCurrency.value, fromCurrency.value];
  updateFlag(fromCurrency, "from-flag");
  updateFlag(toCurrency, "to-flag");
};

// swap crypto
document.getElementById("swap-crypto").onclick = () => {
  [fromCrypto.value, toCrypto.value] = [toCrypto.value, fromCrypto.value];
};

// convert FIAT
document.getElementById("convert-currency").onclick = async () => {
  const amt = +amount.value;
  if (!amt) return;

  currencyResult.innerText = "Converting...";

  const res = await fetch(`${FIAT_API}${fromCurrency.value}`);
  const data = await res.json();

  const rate = data.rates[toCurrency.value];
  const final = (amt * rate).toFixed(3);

  currencyResult.innerText = `${amt} ${fromCurrency.value} = ${final} ${toCurrency.value}`;
  updatedTime.innerText = `Updated: ${new Date().toLocaleString()}`;
};

// Show Top 5 FIAT conversions
document.getElementById("top5-currency").onclick = async () => {
  const amt = +amount.value;
  if (!amt) return;

  top5List.innerHTML = "<li>Fetching...</li>";

  const res = await fetch(`${FIAT_API}${fromCurrency.value}`);
  const data = await res.json();

  const popular = ["USD", "EUR", "GBP", "JPY", "AUD"];

  top5List.innerHTML = popular
    .map(c => `<li>${c}: ${(amt * data.rates[c]).toFixed(3)}</li>`)
    .join("");
};

// convert crypto
document.getElementById("convert-crypto").onclick = async () => {
  const amt = +amount.value;
  if (!amt) return;

  cryptoResult.innerText = "Converting...";

  const ids = `${cryptoList[fromCrypto.value]},${cryptoList[toCrypto.value]}`;

  const res = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
  );
  const data = await res.json();

  const fromUSD = data[cryptoList[fromCrypto.value]].usd;
  const toUSD = data[cryptoList[toCrypto.value]].usd;

  const final = ((amt * fromUSD) / toUSD).toFixed(6);

  cryptoResult.innerText = `${amt} ${fromCrypto.value} = ${final} ${toCrypto.value}`;
  updatedTime.innerText = `Updated: ${new Date().toLocaleString()}`;
};
