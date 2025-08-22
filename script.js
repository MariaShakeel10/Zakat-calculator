// Utility function to format currency
function formatCurrency(amount) {
    return "₨ " + amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Gold Zakat
const goldAmount = document.getElementById("goldAmount");
const goldPrice = document.getElementById("goldPrice");
const goldValueEl = document.getElementById("goldValue");
const goldZakatEl = document.getElementById("goldZakat");

// Silver Zakat
const silverAmount = document.getElementById("silverAmount");
const silverPrice = document.getElementById("silverPrice");
const silverValueEl = document.getElementById("silverValue");
const silverZakatEl = document.getElementById("silverZakat");

// Cash Zakat
const cashAmount = document.getElementById("cashAmount");
const cashZakatEl = document.getElementById("cashZakat");

// Summary
const summaryGoldZakat = document.getElementById("summaryGoldZakat");
const summarySilverZakat = document.getElementById("summarySilverZakat");
const summaryCashZakat = document.getElementById("summaryCashZakat");
const totalZakat = document.getElementById("totalZakat");
const totalZakatSection = document.getElementById("totalZakatSection");

// Buttons
const calculateTotalBtn = document.getElementById("calculateTotal");
const resetBtn = document.getElementById("resetCalculator");

// Calculation Functions
function calculateGold() {
    const amount = parseFloat(goldAmount.value) || 0;
    const price = parseFloat(goldPrice.value) || 0;
    const value = amount * price;
    const zakat = value * 0.025;

    goldValueEl.textContent = formatCurrency(value);
    goldZakatEl.textContent = formatCurrency(zakat);
    summaryGoldZakat.textContent = formatCurrency(zakat);

    return zakat;
}

function calculateSilver() {
    const amount = parseFloat(silverAmount.value) || 0;
    const price = parseFloat(silverPrice.value) || 0;
    const value = amount * price;
    const zakat = value * 0.025;

    silverValueEl.textContent = formatCurrency(value);
    silverZakatEl.textContent = formatCurrency(zakat);
    summarySilverZakat.textContent = formatCurrency(zakat);

    return zakat;
}

function calculateCash() {
    const cash = parseFloat(cashAmount.value) || 0;
    const zakat = cash * 0.025;

    cashZakatEl.textContent = formatCurrency(zakat);
    summaryCashZakat.textContent = formatCurrency(zakat);

    return zakat;
}

// Total Calculation
calculateTotalBtn.addEventListener("click", () => {
    const total = calculateGold() + calculateSilver() + calculateCash();
    totalZakat.textContent = formatCurrency(total);
    totalZakatSection.classList.remove("hidden");
});

// Reset Function
resetBtn.addEventListener("click", () => {
    // Clear inputs
    goldAmount.value = "";
    goldPrice.value = "";
    silverAmount.value = "";
    silverPrice.value = "";
    cashAmount.value = "";

    // Reset outputs
    goldValueEl.textContent = "₨ 0";
    goldZakatEl.textContent = "₨ 0";
    silverValueEl.textContent = "₨ 0";
    silverZakatEl.textContent = "₨ 0";
    cashZakatEl.textContent = "₨ 0";

    summaryGoldZakat.textContent = "₨ 0";
    summarySilverZakat.textContent = "₨ 0";
    summaryCashZakat.textContent = "₨ 0";
    totalZakat.textContent = "₨ 0";

    totalZakatSection.classList.add("hidden");
});

// Auto-update when inputs change
[goldAmount, goldPrice].forEach(el => el.addEventListener("input", calculateGold));
[silverAmount, silverPrice].forEach(el => el.addEventListener("input", calculateSilver));
cashAmount.addEventListener("input", calculateCash);
