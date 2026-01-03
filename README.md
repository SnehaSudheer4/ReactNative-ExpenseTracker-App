# Expense Tracker App

A simple, modern Expense Tracker built with React Native (Expo).

## Features
- **Home:** Overview of Balance, Income, and Expenses.
- **Add:** Add Income or Expense with amount, category, date, and notes.
- **Analytics:** Visual breakdown of expenses by category.
- **Transactions:** List of all transactions with filtering and delete option.
- **Persistence:** Data is saved locally using AsyncStorage.

## Prerequisities
- Node.js installed on your computer.
- Expo Go app installed on your phone (Android/iOS).

## How to Run
1. Open a terminal in the project folder (`d:\project\native`).
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the project:
   ```bash
   npx expo start
   ```
4. Scan the QR code with the Expo Go app on your phone.

## Folder Structure
- `src/components`: Reusable UI components (Card, Button, Input, etc.)
- `src/context`: State management (ExpenseContext) using React Context API.
- `src/screens`: Main application screens (Home, Add, Analytics, List).
- `src/navigation`: Navigation setup (Bottom Tabs).
- `src/utils`: Helper functions and constants (Colors).

## Key Concepts Used
- **Context API**: For managing global state (transactions) without complex libraries like Redux.
- **AsyncStorage**: To save data on the device so it persists after restarting the app.
- **React Navigation**: For switching between screens.
- **Expo**: For easy development and testing.

## Notes for Beginners
- `ExpenseContext.js` handles all the logic (add, delete, save).
- `AsyncStorage` is asynchronous, so we use `async/await`.
- Styling is done using `StyleSheet` which is similar to CSS.
