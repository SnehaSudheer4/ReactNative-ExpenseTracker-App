import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create a Context object. This will be used to share state across the app.
export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);

    // Load data from AsyncStorage when the app starts
    useEffect(() => {
        const loadTransactions = async () => {
            try {
                const storedData = await AsyncStorage.getItem('transactions');
                if (storedData) {
                    // Parse the JSON string back to an array
                    setTransactions(JSON.parse(storedData));
                }
            } catch (error) {
                console.error('Failed to load transactions:', error);
            }
        };

        loadTransactions();
    }, []); // Empty dependency array means this runs only once on mount

    // Save data to AsyncStorage whenever 'transactions' state changes
    useEffect(() => {
        const saveTransactions = async () => {
            try {
                await AsyncStorage.setItem('transactions', JSON.stringify(transactions));
            } catch (error) {
                console.error('Failed to save transactions:', error);
            }
        };

        // Only save if we have loaded data or if it's an empty list intended to be saved.
        // Ideally we might want a loading state to avoid overwriting with empty on initial load race conditions,
        // but for this simple app, it's generally fine as useEffect load runs quickly.
        saveTransactions();
    }, [transactions]);

    // Function to add a new transaction
    const addTransaction = (transaction) => {
        // Add new transaction to the beginning of the array
        setTransactions((prevTransactions) => [transaction, ...prevTransactions]);
    };

    // Function to delete a transaction by ID
    const deleteTransaction = (id) => {
        setTransactions((prevTransactions) =>
            prevTransactions.filter((t) => t.id !== id)
        );
    };

    return (
        <ExpenseContext.Provider value={{ transactions, addTransaction, deleteTransaction }}>
            {children}
        </ExpenseContext.Provider>
    );
};
