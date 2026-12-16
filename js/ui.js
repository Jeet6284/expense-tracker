
// ui.js

import { formatCurrency } from "./calculator.js";


// Display dashboard summary
export function renderDashboard(summary) {

    document.getElementById("totalBalance").textContent =
        formatCurrency(summary.totalBalance);

    document.getElementById("totalIncome").textContent =
        formatCurrency(summary.totalIncome);

    document.getElementById("totalExpense").textContent =
        formatCurrency(summary.totalExpense);
}


// Protect HTML from user-entered text
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, (character) => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });
}


// Format transaction date
function formatDate(date) {

    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}


// Display transaction list
export function renderTransactions(
    transactions,
    onDelete
) {

    const transactionList =
        document.getElementById("transactionList");

    if (transactions.length === 0) {

        transactionList.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <p>No transactions yet.</p>
                <small>Add your first transaction!</small>
            </div>
        `;

        return;
    }


    transactionList.innerHTML = transactions.map((transaction) => {

        const isIncome = transaction.type === "income";

        const icon = isIncome ? "↗" : "↘";

        const amountClass = isIncome
            ? "income-text"
            : "expense-text";

        const iconClass = isIncome
            ? "income-icon"
            : "expense-icon";

        const sign = isIncome ? "+" : "-";

        return `
            <div class="transaction-item">

                <div class="transaction-info">

                    <div class="transaction-icon ${iconClass}">
                        ${icon}
                    </div>

                    <div class="transaction-details">

                        <h3>
                            ${escapeHTML(transaction.description)}
                        </h3>

                        <p>
                            ${escapeHTML(transaction.category)}
                            •
                            ${escapeHTML(formatDate(transaction.date))}
                        </p>

                    </div>

                </div>

                <div class="transaction-right">

                    <span class="transaction-amount ${amountClass}">
                        ${sign}${formatCurrency(transaction.amount)}
                    </span>

                    <button
                        class="delete-btn"
                        data-id="${escapeHTML(transaction.id)}"
                        aria-label="Delete transaction"
                        title="Delete transaction"
                    >
                        ×
                    </button>

                </div>

            </div>
        `;

    }).join("");


    // Delete button events
    transactionList.querySelectorAll(".delete-btn").forEach((button) => {

        button.addEventListener("click", () => {

            const confirmed = confirm(
                "Are you sure you want to delete this transaction?"
            );

            if (confirmed) {
                onDelete(button.dataset.id);
            }

        });

    });

}


// Show form message
export function showMessage(message, type = "success") {

    const messageElement =
        document.getElementById("formMessage");

    messageElement.textContent = message;

    messageElement.style.color =
        type === "error" ? "#e05252" : "#16a36a";

}


// Set today's date
export function setTodayDate() {

    const today = new Date();

    const dateInput = document.getElementById("date");

    dateInput.value =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    dateInput.max = dateInput.value;

    document.getElementById("currentDate").textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

}
