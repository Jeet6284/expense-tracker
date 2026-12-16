
// calculator.js

// Convert number into Indian Rupees
export function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);
}


// Calculate total income, expenses and balance
export function calculateSummary(transactions) {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {

        const amount = Number(transaction.amount);

        if (transaction.type === "income") {
            totalIncome += amount;
        }

        else if (transaction.type === "expense") {
            totalExpense += amount;
        }

    });

    const totalBalance = totalIncome - totalExpense;

    return {
        totalIncome,
        totalExpense,
        totalBalance
    };
}
