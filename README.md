# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

Small Loan EMI Calculator

I have made a react+vite project called Emi calculator which calculates emi based on loan amount, interest rate and tenure

I created EmiCalculator function and imported it to the App.jsx which then goes to the main.jsx and renders the function

There is Inputs for loan amount, annual interest rate, and tenure and validation for empty, negative, or out-of-range values
we are calculating Monthly EMI, total interest, and total payable breakdown

i used node version 26.15.1 and vite 5.4.10

- To run the code go to the EMI_Calculator_App(where our index.html will be) terminal
  npm install
  npm run dev
