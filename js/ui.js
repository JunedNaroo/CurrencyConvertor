
const amountInput = document.getElementById("amount");
const resultInput = document.getElementById("result");

const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");

const rateElement = document.getElementById("rate");
const statusElement = document.getElementById("status");
const updatedElement = document.getElementById("updatedAt");

const historyList = document.getElementById("historyList");

function populateCurrencies(currencies) {
  const entries = Object.entries(currencies);

  [fromSelect, toSelect].forEach(select => {
    select.innerHTML = "";

    entries.forEach(([code, name]) => {
      const option = document.createElement("option");

      option.value = code;
      option.textContent = `${code} - ${name}`;

      select.appendChild(option);
    });
  });

  fromSelect.value = "USD";
  toSelect.value = "INR";
}

function formatMoney(amount, currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 4
  }).format(amount);
}

function showResult(amount, rate, from, to) {
  const converted = amount * rate;

  resultInput.value = formatMoney(converted, to);

  rateElement.textContent =
    `1 ${from} = ${rate.toFixed(5)} ${to}`;

  return converted;
}

function showStatus(message, isError = false) {
  statusElement.textContent = message;
  statusElement.style.color = isError
    ? "#ff7777"
    : "#54d9c2";
}

function saveHistory(item) {
  let history = JSON.parse(
    localStorage.getItem("fxflow_history") || "[]"
  );

  history.unshift(item);
  history = history.slice(0, 10);

  localStorage.setItem(
    "fxflow_history",
    JSON.stringify(history)
  );

  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(
    localStorage.getItem("fxflow_history") || "[]"
  );

  historyList.innerHTML = "";

  if (!history.length) {
    historyList.innerHTML =
      '<p class="empty">No conversions yet. Try your first conversion!</p>';
    return;
  }

  history.forEach(item => {
    const row = document.createElement("div");
    row.className = "history-item";

    const details = document.createElement("span");
    details.textContent =
      `${formatMoney(item.amount, item.from)} → ${item.to}`;

    const converted = document.createElement("strong");
    converted.textContent =
      formatMoney(item.result, item.to);

    row.append(details, converted);
    historyList.appendChild(row);
  });
}

