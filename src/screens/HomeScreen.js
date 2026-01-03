import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ExpenseContext } from '../context/ExpenseContext';
import ScreenWrapper from '../components/ScreenWrapper';
import Card from '../components/Card';
import TransactionItem from '../components/TransactionItem';
import { colors } from '../utils/colors';
import { formatCurrency } from '../utils/helpers';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
    const { transactions } = useContext(ExpenseContext);

    // Calculate totals
    const totalIncome = transactions
        .filter(t => t.type === 'Income')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpense = transactions
        .filter(t => t.type === 'Expense')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const balance = totalIncome - totalExpense;

    // Get recent transactions (first 5)
    const recentTransactions = transactions.slice(0, 5);

    return (
        <ScreenWrapper>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Header Section */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Welcome Back</Text>
                        <Text style={styles.username}>My Wallet</Text>
                    </View>
                    <View style={styles.profileIcon}>
                        <Ionicons name="wallet-outline" size={24} color={colors.primary} />
                    </View>
                </View>

                {/* Balance Card */}
                <Card style={styles.balanceCard}>
                    <View>
                        <Text style={styles.balanceLabel}>Total Balance</Text>
                        <Text style={styles.balanceAmount}>{formatCurrency(balance)}</Text>
                    </View>

                    <View style={styles.statsRow}>
                        {/* Income Stat */}
                        <View style={styles.statItem}>
                            <View style={styles.statIconRow}>
                                <View style={[styles.statIconBack, { backgroundColor: '#E6F7F2' }]}>
                                    <Ionicons name="arrow-down" size={14} color={colors.income} />
                                </View>
                                <Text style={styles.statLabel}>Income</Text>
                            </View>
                            <Text style={styles.statValue}>{formatCurrency(totalIncome)}</Text>
                        </View>

                        {/* Expense Stat */}
                        <View style={styles.statItem}>
                            <View style={styles.statIconRow}>
                                <View style={[styles.statIconBack, { backgroundColor: '#FDE8E8' }]}>
                                    <Ionicons name="arrow-up" size={14} color={colors.expense} />
                                </View>
                                <Text style={styles.statLabel}>Expense</Text>
                            </View>
                            <Text style={styles.statValue}>{formatCurrency(totalExpense)}</Text>
                        </View>
                    </View>
                </Card>

                {/* Recent Transactions Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Transactions</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Transactions')}>
                        <Text style={styles.seeAll}>See All</Text>
                    </TouchableOpacity>
                </View>

                {/* List of recent transactions */}
                {recentTransactions.length > 0 ? (
                    recentTransactions.map(item => (
                        <TransactionItem key={item.id} item={item} />
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Ionicons name="receipt-outline" size={48} color={colors.textSecondary} />
                        <Text style={styles.emptyText}>No recent transactions.</Text>
                        <Text style={styles.emptySubText}>Start by adding a new expense.</Text>
                    </View>
                )}
            </ScrollView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 10,
    },
    greeting: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    username: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    profileIcon: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    balanceCard: {
        backgroundColor: colors.primary, // Using primary color for balance card
        marginBottom: 25,
        padding: 20,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 5,
    },
    balanceAmount: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255,255,255,0.15)', // Semi-transparent background
        borderRadius: 12,
        padding: 15,
    },
    statItem: {
        flex: 1,
    },
    statIconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    statIconBack: {
        width: 20,
        height: 20,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 6,
    },
    statLabel: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
    },
    statValue: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    seeAll: {
        color: colors.primary,
        fontWeight: '600',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        fontSize: 16,
        color: colors.textSecondary,
        fontWeight: '600',
        marginTop: 10,
    },
    emptySubText: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 5,
    }
});
