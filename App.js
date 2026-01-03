import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ExpenseProvider } from './src/context/ExpenseContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    // Wrap the app in our Context Provider so all screens can access the data
    <ExpenseProvider>
      {/* Set Status Bar to dark to suit our light theme */}
      <StatusBar style="dark" />
      {/* Navigation Controller */}
      <AppNavigator />
    </ExpenseProvider>
  );
}
