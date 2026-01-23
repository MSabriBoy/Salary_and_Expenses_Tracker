const salary = document.getElementById('total-salary');
const addBtn = document.getElementById('add-salary');
const editBtn = document.getElementById('edit-salary');
const showSalary = document.getElementById('show-salary');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const submitBtn = document.getElementById('submit-btn');
const tableBody = document.getElementById('table-body');
const totalExpense = document.getElementById('total-expenses');
const remainingBalance = document.getElementById('remaining-amount');
const resetBtn = document.getElementById('resetBtn');
const trash = document.getElementById('trash-th');
const chartCanvas = document.getElementById('expenseChart');
const downloadBtn = document.getElementById('download-report');
const currencySelector = document.getElementById("currency-selector");

const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€"
};


let totalExpenseValue = 0;
let totalSalary = 0;
let expenses = [];
let salaryLocked = false;
let warningShown = false;
let expenseChart = null;
let currentCurrency = "INR";
let currentRate = 1;


addBtn.addEventListener("click", (event) => {
    event.preventDefault();

    let inputValue = Number(salary.value);


    if (!inputValue || inputValue <= 0) {
        alert("Enter valid salary!");
        return;
    }

    let salaryInINR =
        currentCurrency === "INR"
            ? inputValue
            : inputValue / currentRate;
    totalSalary = salaryInINR;

    showSalary.textContent = `Total Salary = ${totalSalary}`;

    localStorage.setItem("salary", totalSalary);
    salary.value = "";

    salary.disabled = true;
    addBtn.disabled = true;
    salaryLocked = true;

    renderAllValues();
    rerenderExpenseTable();


    console.log(totalSalary)
});

editBtn.addEventListener("click", (event) => {

    event.preventDefault();

    salary.disabled = false;
    addBtn.disabled = false;
    salaryLocked = false;



    salary.focus();
});

submitBtn.addEventListener("click", (event) => {
    event.preventDefault();


    const expenseName = expenseNameInput.value;
    const expenseAmount = Number(expenseAmountInput.value);


    if (!expenseName || !expenseAmount) {
        alert("Both fields are required!");
        return;
    } else if (expenseAmount <= 0) {
        alert("Please Enter valid inputs!");
        return;
    }

    let amountInINR =
        currentCurrency === "INR"
            ? expenseAmount
            : expenseAmount / currentRate;

    const expenseObj = {
        id: Date.now(),
        name: expenseName,
        amount: amountInINR

    };

    expenses.push(expenseObj);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    addRowToTable(expenseObj);

    trash.style.display = "table-cell";

    totalExpenseValue += amountInINR;

    totalExpense.textContent = totalExpenseValue;

    renderAllValues();
    rerenderExpenseTable();

    expenseNameInput.value = "";
    expenseAmountInput.value = "";

});

downloadBtn.addEventListener("click", () => {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const remaining = totalSalary - totalExpenseValue;
    const warningLimit = totalSalary * 0.10;

    // Currency text safe for PDF
    const pdfCurrency =
        currentCurrency === "INR" ? "Rs" : currentCurrency;

    // ---------------- TITLE ----------------
    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text("Expense Report", 14, 20);

    // ---------------- SUMMARY ----------------
    doc.setFontSize(12);

    const salaryConverted = (totalSalary * currentRate).toFixed(2);
    const expenseConverted = (totalExpenseValue * currentRate).toFixed(2);
    const remainingConverted = (remaining * currentRate).toFixed(2);

    doc.text(`Total Salary: ${pdfCurrency} ${salaryConverted}`, 14, 35);
    doc.text(`Total Expenses: ${pdfCurrency} ${expenseConverted}`, 14, 43);

    // Remaining Balance color logic
    if (remaining <= warningLimit) {
        doc.setTextColor(255, 0, 0); // RED
    } else {
        doc.setTextColor(0, 0, 0); // BLACK
    }

    doc.text(`Remaining Balance: ${pdfCurrency} ${remainingConverted}`, 14, 51);

    // Reset color back to black
    doc.setTextColor(0, 0, 0);

    // ---------------- TABLE ----------------

    const tableBody = expenses.map((exp, index) => [
        index + 1,
        exp.name,
        `${pdfCurrency} ${(exp.amount * currentRate).toFixed(2)}`
    ]);

    doc.autoTable({
        startY: 65,
        head: [['S. No.', 'Expense Name', 'Amount']],
        body: tableBody,
        theme: "grid"
    });

    doc.save("Expense_Report.pdf");
});



currencySelector.addEventListener("change", async () => {

    const selected = currencySelector.value;

    currentCurrency = selected;

    localStorage.setItem("currency", selected);

    if (selected === "INR") {
        currentRate = 1;
        renderAllValues();
        rerenderExpenseTable();
        return;
    }

    const rate = await getConversionRate(selected);
    if (!rate) return;

    currentRate = rate;

    localStorage.setItem("currencyRate", rate);

    renderAllValues();
    rerenderExpenseTable();

});

async function getConversionRate(toCurrency) {
    try {
        const res = await fetch(
            `https://api.frankfurter.app/latest?from=INR&to=${toCurrency}`
        );
        const data = await res.json();

        // rate for required currency
        const rate = data.rates[toCurrency];
        return rate; // e.g., 0.012
    } catch (error) {
        console.error("Conversion API error:", error);
        return null;
    }
}

function updateUIforINR() {
    showSalary.textContent = `Total Salary = ₹ ${totalSalary}`;
    totalExpense.textContent = totalExpenseValue;
    remainingBalance.textContent =
        `Remaining Balance = ₹ ${totalSalary - totalExpenseValue}`;
}

function renderAllValues() {

    const remaining = totalSalary - totalExpenseValue;
    const warningLimit = totalSalary * 0.10;

    const convertedSalary = (totalSalary * currentRate).toFixed(2);
    const convertedExpenses = (totalExpenseValue * currentRate).toFixed(2);
    const convertedRemaining = ((remaining) * currentRate).toFixed(2);

    const symbol = currencySymbols[currentCurrency] || "";

    showSalary.textContent =
        `Total Salary = ${symbol} ${convertedSalary}`;
    totalExpense.textContent = ` ${symbol} ${convertedExpenses}`;
    remainingBalance.textContent =
        `Remaining Balance = ${symbol} ${convertedRemaining}`;

    if (remaining <= warningLimit && totalSalary > 0) {
        remainingBalance.style.color = "#ff0000";

        if (!warningShown) {
            alert(" ⚠ Warning: Your Remaining Balance is below 10% of your salary!");
            warningShown = true;
        }
    } else {
        remainingBalance.style.color = "#000";
        warningShown = false;
    }

    updateChart();
}

function rerenderExpenseTable() {
    tableBody.innerHTML = "";
    expenses.forEach(exp => addRowToTable(exp));
}


function addRowToTable(expense) {

    const displayAmount =
        (expense.amount * currentRate).toFixed(2);

    const row = document.createElement("tr");

    row.innerHTML = `
        <td style="font-weight: ">${expense.name}</td>
        <td>${displayAmount}</td>
        <td>
            <button style="width:100%;" class="delete-btn" data-id="${expense.id}">
            🗑️
            </button>
        </td>
    `;

    tableBody.appendChild(row);
}

tableBody.addEventListener("click", (event) => {

    const deleteBtn = event.target.closest(".delete-btn");

    if (!deleteBtn) return;

    const id = Number(deleteBtn.dataset.id);
    deleteExpense(id);
});

function deleteExpense(id) {

    const expenseIndex = expenses.findIndex(exp => exp.id === id);
    if (expenseIndex === -1) return;

    const deletedExpense = expenses[expenseIndex];

    expenses.splice(expenseIndex, 1);

    totalExpenseValue -= deletedExpense.amount;
    localStorage.setItem("expenses", JSON.stringify(expenses));

    tableBody.innerHTML = "";

    expenses.forEach(exp => addRowToTable(exp));

    totalExpense.textContent = totalExpenseValue;

    renderAllValues();
    rerenderExpenseTable();

    if (expenses.length === 0) {
        trash.style.display = "none";
    }
}

function updateChart() {

    if (totalSalary <= 0) return;

    const remaining = totalSalary - totalExpenseValue;

    const data = {
        labels: ["Remaining Balance", "Total Expenses"],
        datasets: [{
            data: [remaining, totalExpenseValue],
            backgroundColor: ["#4CAF50", "#FF6384"],
            hoverOffset: 20
        }],


    };

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(chartCanvas, {
        type: "pie",
        plugins: [ChartDataLabels],
        data: data,
        options: {
            responsive: true,
            plugins: {
                datalabels: {
                    color: "#fff",
                    formatter: (value, context) => {
                        const total = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${percentage}%`;
                    }
                }
            }
        }
    });
    console.log("Chart updated...");
}

window.addEventListener("DOMContentLoaded", () => {
    const savedSalary = localStorage.getItem("salary");
    const savedCurrency = localStorage.getItem("currency");
    const savedRate = localStorage.getItem("currencyRate");
    if (savedSalary) {
        totalSalary = Number(savedSalary);
        salary.disabled = true;
        addBtn.disabled = true;
        salaryLocked = true;
    }

    if (savedCurrency) {
        currentCurrency = savedCurrency;
        currencySelector.value = savedCurrency;
    }

    if (currentCurrency === "INR") {
        currentRate = 1;
    } else if (savedRate) {
        currentRate = Number(savedRate);

    }

    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    expenses = savedExpenses;

    totalExpenseValue = expenses.reduce(
        (sum, exp) => sum + exp.amount,
        0
    );

    renderAllValues();
    rerenderExpenseTable();

    if (expenses.length > 0) {
        trash.style.display = "table-cell";
    } else {
        trash.style.display = "none";
    }

});

resetBtn.addEventListener("click", () => {
    localStorage.clear();
    location.reload();

});