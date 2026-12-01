# Loan EMI Calculator

A responsive loan EMI calculator built using React.

## Features

- Loan amount input
- Annual interest rate input
- Loan tenure input
- Input validation
- Monthly EMI calculation
- Total interest calculation
- Total repayment calculation
- Supports zero-interest loans
- Responsive design

## Tech Stack

- React
- JavaScript
- CSS
- Vite

## How to Run

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in VS Code.
4. Run:

   npm install

5. Start the development server:

   npm run dev

6. Open the localhost URL provided by Vite.

## EMI Formula

EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Number of monthly payments

For zero interest, EMI = Principal / Number of months.