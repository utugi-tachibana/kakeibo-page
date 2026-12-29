const STORAGE_KEY = "kakeibo-entries";

const form = document.querySelector("form");
const dateInput = document.getElementById("date");
const itemInput = document.getElementById("item");
const typeInput = document.getElementById("type");
const amountInput = document.getElementById("amount");
const entriesList = document.querySelector(".entries");
const totalElement = document.querySelector(".total");

function loadEntries() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return [];
    }

    try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed;
    } catch {
        return [];
    }
}

function saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function typeLabel(type) {
    return type === "income" ? "収入" : "支出";
}

function calculateTotal(entries) {
    return entries.reduce((sum, entry) => {
        const amount = Number(entry.amount);
        if (entry.type === "income") {
            return sum + amount;
        }
        return sum - amount;
    }, 0);
}

function render(entries) {
    entriesList.replaceChildren();

    for (const entry of entries) {
        const item = document.createElement("li");
        item.textContent = `${entry.date} ${typeLabel(entry.type)} ${entry.item} ${entry.amount}円`;
        entriesList.appendChild(item);
    }

    totalElement.textContent = `合計金額: ${calculateTotal(entries)}円`;
}

function resetForm() {
    dateInput.value = "";
    itemInput.value = "";
    amountInput.value = "";
    typeInput.value = "expense";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const date = dateInput.value;
    const item = itemInput.value.trim();
    const type = typeInput.value;
    const amount = Number(amountInput.value);

    if (!date || !item || !(amount > 0)) {
        return;
    }

    const entries = loadEntries();
    entries.push({ date, item, type, amount });
    saveEntries(entries);
    render(entries);
    resetForm();
});

render(loadEntries());
