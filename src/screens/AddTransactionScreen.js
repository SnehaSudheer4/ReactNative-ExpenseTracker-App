import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { ExpenseContext } from '../context/ExpenseContext';
import ScreenWrapper from '../components/ScreenWrapper';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../utils/colors';

const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Bills', 'Salary', 'Health', 'Entertainment', 'Other'];

export default function AddTransactionScreen({ navigation }) {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [type, setType] = useState('Expense');
    const [note, setNote] = useState('');

    const { addTransaction } = useContext(ExpenseContext);

    const handleSave = () => {
        // Basic validation
        if (!amount || isNaN(amount) || Number(amount) <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid amount.');
            return;
        }

        const newTransaction = {
            id: Date.now().toString(), // Simple unique ID generation
            amount: parseFloat(amount),
            category,
            type,
            note,
            date: new Date().toISOString(), // Storing date as ISO string
        };

        addTransaction(newTransaction);
        navigation.goBack(); // Return to previous screen
    };

    return (
        <ScreenWrapper>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <Text style={styles.headerTitle}>Add New</Text>

                    {/* Type Toggle Switch */}
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleBtn, type === 'Expense' && styles.activeExpense]}
                            onPress={() => setType('Expense')}
                        >
                            <Text style={[styles.toggleText, type === 'Expense' && styles.activeText]}>Expense</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.toggleBtn, type === 'Income' && styles.activeIncome]}
                            onPress={() => setType('Income')}
                        >
                            <Text style={[styles.toggleText, type === 'Income' && styles.activeText]}>Income</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Amount Input */}
                    <Input
                        label="Amount ($)"
                        value={amount}
                        onChangeText={setAmount}
                        placeholder="0.00"
                        keyboardType="numeric"
                    />

                    {/* Custom Category Selector */}
                    <Text style={styles.label}>Category</Text>
                    <View style={styles.categoryRow}>
                        {CATEGORIES.map(cat => (
                            <TouchableOpacity
                                key={cat}
                                style={[
                                    styles.catChip,
                                    category === cat && { backgroundColor: type === 'Income' ? colors.income : colors.expense }
                                ]}
                                onPress={() => setCategory(cat)}
                            >
                                <Text style={[
                                    styles.catText,
                                    category === cat && styles.activeCatText
                                ]}>{cat}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Note Input */}
                    <Input
                        label="Note (Optional)"
                        value={note}
                        onChangeText={setNote}
                        placeholder="Add a description..."
                    />

                    <View style={styles.footer}>
                        <Button title="Save Transaction" onPress={handleSave} type="primary" />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginVertical: 20,
        textAlign: 'center',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 4,
        marginBottom: 24,
    },
    toggleBtn: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 10,
    },
    activeExpense: {
        backgroundColor: colors.expense,
    },
    activeIncome: {
        backgroundColor: colors.income,
    },
    toggleText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    activeText: {
        color: '#fff',
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textSecondary,
        marginBottom: 10,
    },
    categoryRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 16,
    },
    catChip: {
        backgroundColor: colors.card,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: colors.border,
    },
    catText: {
        color: colors.textPrimary,
        fontSize: 14,
    },
    activeCatText: {
        color: '#fff',
        fontWeight: '600',
    },
    footer: {
        marginTop: 20,
    }
});
