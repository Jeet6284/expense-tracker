
// storage.js

const STORAGE_KEY = "phase02_expense_tracker";


// Get transactions from Local Storage
export function getTransactions() {

    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return [];
        }

        const transactions = JSON.parse(savedData);

        return Array.isArray(transactions) ? transactions : [];

    } catch (error) {

        console.error("Error loading transactions:", error);

        return [];

    }
}


// Save transactions in Local Storage
export function saveTransactions(transactions) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(transactions)
        );

        return true;

    } catch (error) {

        console.error("Error saving transactions:", error);

        return false;

    }
}
