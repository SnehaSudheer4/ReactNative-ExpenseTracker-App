import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ExpenseContext } from '../context/ExpenseContext';
import ScreenWrapper from '../components/ScreenWrapper';
import TransactionItem from '../components/TransactionItem';
import { colors } from '../utils/colors';

export default function TransactionListScreen() {
    const { transactions, deleteTransaction } = useContext(ExpenseContext);
    const [filter, setFilter] = useState('All'); // 'All', 'Expense', 'Income'

    // Filter transactions based on selection
    const filteredTransactions = transactions.filter(t => {
        if (filter === 'All') return true;
        return t.type === filter;
    });

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.title}>All Transactions</Text>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                {['All', 'Expense', 'Income'].map(f => (
                    <TouchableOpacity
                        key={f}
                        style={[
                            styles.filterTab,
                            filter === f && styles.activeFilterTab,
                            filter === f && f === 'Income' && { backgroundColor: colors.income },
                            filter === f && f === 'Expense' && { backgroundColor: colors.expense }
                        ]}
                        onPress={() => setFilter(f)}
                    >
                        <Text style={[
                            styles.filterText,
                            filter === f && styles.activeFilterText
                        ]}>{f}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredTransactions}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TransactionItem item={item} onDelete={deleteTransaction} />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No transactions found.</Text>
                    </View>
                }
            />
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingVertical: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    filterContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        backgroundColor: colors.card,
        padding: 6,
        borderRadius: 12,
    },
    filterTab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    activeFilterTab: {
        backgroundColor: colors.primary,
    },
    filterText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    activeFilterText: {
        color: '#fff',
    },
    listContent: {
        paddingBottom: 80, // Space for bottom tab bar
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        color: colors.textSecondary,
        fontSize: 16,
    }
});
