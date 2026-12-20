import React, { useState } from "react";
import "./App.css";

const EmiCalculator = () => {
  //we will use 'useState' to change the state of variables
  const [amount, setAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState(""); // in years
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const validate = () => {
    const newErrors = {};
    //This parsefloat is to convert integer to floating number to make it easy for users to understand and calculate
    const p = parseFloat(amount);
    const r = parseFloat(interestRate);
    const t = parseFloat(tenure);
    //This code is for input validation of amount, interest rate and tenure
    if (!amount || isNaN(p) || p <= 0) {
      newErrors.amount = "loan amount must be greater than 0.";
    }
    if (!interestRate || isNaN(r) || r <= 0 || r > 100) {
      newErrors.interestRate = "interest rate must be between 0.01% and 100%.";
    }
    if (!tenure || isNaN(t) || t <= 0 || t > 50) {
      newErrors.tenure = "Enter a valid tenure between 1 and 50 years.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // this is to check if the input is still valid and to show newerrors
  };

  const calculateEmi = (e) => {
    //This is for everytime we refresh page it will check if there is any errors in input for validation
    e.preventDefault();
    if (!validate()) {
      setResult(null);
      return;
    }
    //We are initialising amount, interest and tenure and convert it to float number
    const principal = parseFloat(amount);
    const monthlyRate = parseFloat(interestRate) / 12 / 100;
    const months = parseFloat(tenure) * 12;

    // below code will be the formula for calculating loan emi
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;
    //THis will print the calcualted amount on the website and set the result to it
    setResult({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
    });
  };

  return (
    //below code is jsx which is writing html inside react for emi calculator function
    <div className="emi-container">
      <h2>Small Loan EMI Calculator</h2>
      <form onSubmit={calculateEmi} noValidate>
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {errors.amount && <span className="error">{errors.amount}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="interestRate">Interest rate</label>
          <input
            id="interestRate"
            type="number"
            step="0.01"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
          {errors.interestRate && (
            <span className="error">{errors.interestRate}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="tenure">Tenure</label>
          <input
            id="tenure"
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
          {errors.tenure && <span className="error">{errors.tenure}</span>}
        </div>

        <div className="button-group">
          <button type="submit" className="btn-calculate">
            Calculate EMI
          </button>
        </div>
      </form>

      {result && (
        <div className="results">
          <div className="result-item">
            <span>Monthly EMI:</span>
            <strong>₹{Number(result.emi).toLocaleString("en-IN")}</strong>
          </div>
          <div className="result-item">
            <span>Total Interest:</span>
            <strong>
              ₹{Number(result.totalInterest).toLocaleString("en-IN")}
            </strong>
          </div>
          <div className="result-item total">
            <span>Total Payment:</span>
            <strong>
              ₹{Number(result.totalPayment).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmiCalculator;
