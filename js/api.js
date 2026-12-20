
const API_BASE = "https://api.frankfurter.dev/v1";

// 1. Fetch all supported currencies
async function getCurrencies() {
  try {
    const response = await fetch(`${API_BASE}/currencies`);

    if (!response.ok) {
      throw new Error("Unable to load currencies.");
    }

    const currencies = await response.json();

    return currencies;

  } catch (error) {
    console.error("Currency API Error:", error);
    throw error;
  }
}

// 2. Fetch exchange rate between two currencies
async function getExchangeRate(from, to) {
  try {

    // Same currency: exchange rate is always 1
    if (from === to) {
      return {
        rate: 1,
        date: new Date().toISOString().slice(0, 10)
      };
    }

    // API endpoint
    const url = `${API_BASE}/latest?base=${encodeURIComponent(from)}&symbols=${encodeURIComponent(to)}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch exchange rate.");
    }

    const data = await response.json();

    // Validate exchange rate
    if (
      !data.rates ||
      typeof data.rates[to] !== "number"
    ) {
      throw new Error("Exchange rate unavailable.");
    }

    // Return exchange rate and date
    return {
      rate: data.rates[to],
      date: data.date
    };

  } catch (error) {
    console.error("Exchange Rate Error:", error);
    throw error;
  }
}
