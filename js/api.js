
const API_BASE = "https://api.frankfurter.dev/v1";

async function getCurrencies() {
  const response = await fetch(`${API_BASE}/currencies`);

  if (!response.ok) {
    throw new Error("Unable to load currencies.");
  }

  return response.json();
}

async function getExchangeRate(from, to) {
  if (from === to) return 1;

  const url = `${API_BASE}/latest?base=${from}&symbols=${to}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch exchange rate.");
  }

  const data = await response.json();

  if (!data.rates || typeof data.rates[to] !== "number") {
    throw new Error("Exchange rate unavailable.");
  }

  return {
    rate: data.rates[to],
    date: data.date
  };
}

