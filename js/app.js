
// app.js

import {
    calculateSummary
} from "./calculator.js";

import {
    getTransactions,
    saveTransactions
} from "./storage.js";

import {
    renderDashboard,
    renderTransactions,
    showMessage,
    setTodayDate
} from "./ui.js";


// Load saved transactions
let transactions = getTransactions();


// Get HTML elements
const transactionForm =
    document.getElementById("transactionForm");

const filterType =
    document.getElementById("filterType");


// Generate unique transaction ID
function generateId() {

    return crypto.randomUUID();

}


// Save data and update dashboard
function updateApp() {

    saveTransactions(transactions);

    const summary = calculateSummary(transactions);

    renderDashboard(summary);

    renderTransactions(
        getFilteredTransactions(),
        deleteTransaction
    );

}


// Filter transactions
function getFilteredTransactions() {

    const selectedType = filterType.value;

    if (selectedType === "all") {
        return [...transactions];
    }

    return transactions.filter((transaction) => {

        return transaction.type === selectedType;

    });

}


// Add transaction
transactionForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const description =
        document.getElementById("description").value.trim();

    const amount =
        Number(document.getElementById("amount").value);

    const type =
        document.getElementById("type").value;

    const category =
        document.getElementById("category").value;

    const date =
        document.getElementById("date").value;


    // Validate form
    if (!description || !date || !Number.isFinite(amount) || amount <= 0) {

        showMessage(
            "Please enter valid transaction details.",
            "error"
        );

        return;

    }

    const selectedDate = new Date(date + "T00:00:00");

    if (
        Number.isNaN(selectedDate.getTime()) ||
        date > new Date().toLocaleDateString("en-CA")
    ) {

        showMessage(
            "Please select a valid date.",
            "error"
        );

        return;

    }


    // Create transaction object
    const newTransaction = {

        id: generateId(),

        description: description,

        amount: amount,

        type: type,

        category: category,

        date: date,

        createdAt: new Date().toISOString()

    };


    // Add transaction
    transactions.unshift(newTransaction);


    // Save and update
    updateApp();

    transactionForm.reset();

    setTodayDate();

    showMessage("Transaction added successfully!");

});


// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter((transaction) => {

        return transaction.id !== id;

    });

    updateApp();

    showMessage("Transaction deleted successfully!");

}


// Filter change event
filterType.addEventListener("change", () => {

    renderTransactions(
        getFilteredTransactions(),
        deleteTransaction
    );

});


// Start application
function initApp() {

    setTodayDate();

    updateApp();

    console.log("Expense Tracker started successfully!");

}


// Run app
initApp();
