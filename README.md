# 💰 Salary & Expense Tracker Dashboard

A modern, responsive web application to manage income, track expenses, visualize spending patterns, convert currencies in real time, and export professional PDF reports.

Built using **HTML, CSS, and Vanilla JavaScript**, with Chart.js for data visualization, jsPDF for report generation, and a live currency-conversion API.

## 🔗 Live Demo
https://msabriboy.github.io/Salary_and_Expenses_Tracker/

## 📌 Overview

This project enables users to:

- Lock their total salary after entry
- Add and remove expenses dynamically
- Monitor remaining balance in real time
- Receive alerts when the balance drops below 10%
- Switch currencies instantly
- Export financial data as a downloadable PDF

All data is stored locally in the browser using **LocalStorage**.

## 🚀 Features

- Add & lock total salary  
- Add, delete, and manage expenses  
- Remaining balance warning (turns red when below 10%) 
- Currency live conversion (INR / USD / EUR)  
- Pie chart visualization (Remaining vs Expenses)
- Percentage labels on charts 
- PDF export with conditional styling  
- Persistent data storage via LocalStorage  
- Responsive dashboard layout  
- Clean, professional UI  

## 🛠️ Tech Stack

- **HTML5**
- **CSS3** (Grid & Flexbox)
- **JavaScript (Vanilla)**
- **Chart.js** - for pie chart visualization
- **chartjs-plugin-datalabels** - percentage labels
- **jsPDF + AutoTable** - PDF export
- **Frankfurter Exchange API** - live currency rates
- **Browser LocalStorage** - saving salary & expenses

## ⚙️ How the Application Works

1. Enter the total salary and lock it.
2. Add expenses in the selected currency.
3. Internally, all values are stored in INR.
4. Switching currency converts all displayed values instantly.
5. A pie chart shows remaining balance versus total expenses.
6. When the remaining balance drops below 10%, a warning is shown.
7. Download a detailed PDF report at any time.

## 📸 Screenshots

<p align="center">
    <img src="./screenshorts/dashboard1.jpeg" width="700"/>
</p>
<p align="center">
    <img src="./screenshorts/dashboard2.jpeg" width="700"/>
</p>
<p align="center">
    <img src="./screenshorts/dashboard3.jpeg" width="700"/>
</p>
<p align="center">
    <img src="./screenshorts/dashboard4.jpeg" width="700"/>
</p>
<p align="center">
    <img src="./screenshorts/pdf_output1.png" width="700"/>
</p>
<p align="center">
    <img src="./screenshorts/pdf_output2.png" width="700"/>
</p>

## ▶️ Running the Project Locally

1. Clone the repository:


```bash 
git clone https://github.com/MSabriBoy/Salary_and_Expenses_Tracker.git 

```

2. Navigate to the project directory:

cd Salary_and_Expenses_Tracker

3. Open the app:
Open index.html in your browser.
No backend server is required — the app runs entirely on the frontend.

## 🌍 Currency Conversion API

Uses:

Frankfurter Exchange API

https://api.frankfurter.app/latest?from=INR&to=USD

## 📄 PDF Export Includes

- Total Salary
- Total Expenses
- Remaining Balance (red if low)
- Expense table with amounts
- Currency applied correctly

## ⭐ Support

If you found this project helpful or interesting, consider giving it a ⭐ on GitHub!