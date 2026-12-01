import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function formatINR(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);

  return (
    principal * monthlyRate * factor /
    (factor - 1)
  );
}

function LoanEMICalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function handleCalculate(event) {
    event.preventDefault();

    const loanAmount = Number(amount);
    const interestRate = Number(rate);
    const years = Number(tenure);

    const validationErrors = {};

    if (
      !amount.trim() ||
      !Number.isFinite(loanAmount) ||
      loanAmount <= 0
    ) {
      validationErrors.amount =
        "Enter a loan amount greater than 0.";
    }

    if (
      !rate.trim() ||
      !Number.isFinite(interestRate) ||
      interestRate < 0 ||
      interestRate > 100
    ) {
      validationErrors.rate =
        "Enter an interest rate between 0 and 100%.";
    }

    if (
      !tenure.trim() ||
      !Number.isFinite(years) ||
      years <= 0 ||
      years > 50
    ) {
      validationErrors.tenure =
        "Enter tenure between 1 and 50 years.";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setResult(null);
      return;
    }

    const months = Math.round(years * 12);

    const emi = calculateEMI(
      loanAmount,
      interestRate,
      months
    );

    const totalPayment = emi * months;

    const totalInterest = totalPayment - loanAmount;

    setResult({
      emi,
      totalInterest,
      totalPayment,
      months
    });
  }

  return (
    <main className="page">
      <section className="calculator">

        <header>
          <div className="logo">₹</div>

          <div>
            <h1>Loan EMI Calculator</h1>
            <p>
              Plan your monthly repayments with confidence.
            </p>
          </div>
        </header>

        <form onSubmit={handleCalculate} noValidate>

          <label>
            Loan Amount (₹)

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter loan amount"
              aria-invalid={!!errors.amount}
            />

            {errors.amount && (
              <small>{errors.amount}</small>
            )}
          </label>

          <label>
            Annual Interest Rate (%)

            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter interest rate"
              aria-invalid={!!errors.rate}
            />

            {errors.rate && (
              <small>{errors.rate}</small>
            )}
          </label>

          <label>
            Loan Tenure (Years)

            <input
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter tenure"
              aria-invalid={!!errors.tenure}
            />

            {errors.tenure && (
              <small>{errors.tenure}</small>
            )}
          </label>

          <button type="submit">
            Calculate EMI
          </button>

        </form>

        {result && (
          <section className="results">

            <p className="eyebrow">
              Your Monthly EMI
            </p>

            <div className="emi">
              {formatINR(result.emi)}
            </div>

            <div className="summary">

              <div>
                <span>Total Interest</span>
                <strong>
                  {formatINR(result.totalInterest)}
                </strong>
              </div>

              <div>
                <span>Total Payment</span>
                <strong>
                  {formatINR(result.totalPayment)}
                </strong>
              </div>

              <div>
                <span>Number of Payments</span>
                <strong>
                  {result.months} Months
                </strong>
              </div>

            </div>

          </section>
        )}

        <footer>
          Estimate only. Actual loan terms may vary.
        </footer>

      </section>
    </main>
  );
}

function App() {
  return <LoanEMICalculator />;
}

createRoot(document.getElementById("root")).render(<App />);