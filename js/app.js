
let currentRate = null;
let currentRateDate = null;
let isLoading = false;

async function initializeApp() {
  try {
    showStatus("Loading currencies...");

    const currencies = await getCurrencies();
    populateCurrencies(currencies);

    renderHistory();

    await convertCurrency();

  } catch (error) {
    showStatus(error.message, true);
  }
}

async function convertCurrency() {
  if (isLoading) return;

  const amount = Number(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!Number.isFinite(amount) || amount < 0) {
    showStatus("Please enter a valid amount.", true);
    resultInput.value = "";
    return;
  }

  isLoading = true;

  const convertBtn = document.getElementById("convertBtn");
  convertBtn.disabled = true;
  convertBtn.textContent = "Converting...";

  try {
    const data = await getExchangeRate(from, to);

    currentRate = data.rate;
    currentRateDate = data.date;

    const converted = showResult(
      amount,
      currentRate,
      from,
      to
    );

    updatedElement.textContent =
      `Rate date: ${currentRateDate}`;

    showStatus("Conversion successful!");

    return {
      amount,
      converted,
      from,
      to
    };

  } catch (error) {
    showStatus(error.message, true);
    resultInput.value = "";
    rateElement.textContent = "Unavailable";

  } finally {
    isLoading = false;
    convertBtn.disabled = false;
    convertBtn.innerHTML =
      'Convert Currency <span>→</span>';
  }
}

// Convert button
document.getElementById("convertBtn")
  .addEventListener("click", async () => {
    const conversion = await convertCurrency();

    if (conversion) {
      saveHistory({
        ...conversion,
        timestamp: new Date().toISOString()
      });
    }
  });

// Swap currencies
document.getElementById("swapBtn")
  .addEventListener("click", async () => {
    const previousFrom = fromSelect.value;

    fromSelect.value = toSelect.value;
    toSelect.value = previousFrom;

    await convertCurrency();
  });

// Quick amount buttons
document.querySelectorAll("[data-amount]")
  .forEach(button => {
    button.addEventListener("click", async () => {
      amountInput.value = button.dataset.amount;
      await convertCurrency();
    });
  });

// Recalculate when the amount changes
amountInput.addEventListener("input", async () => {
  if (amountInput.value === "") {
    resultInput.value = "";
    return;
  }

  await convertCurrency();
});

// Recalculate when currencies change
fromSelect.addEventListener("change", convertCurrency);
toSelect.addEventListener("change", convertCurrency);

// Clear conversion history
document.getElementById("clearHistory")
  .addEventListener("click", () => {
    localStorage.removeItem("fxflow_history");
    renderHistory();
    showStatus("Conversion history cleared.");
  });

// Start application
initializeApp();

