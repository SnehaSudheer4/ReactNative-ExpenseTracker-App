import React, { useContext } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { ExpenseContext } from '../context/ExpenseContext';
import ScreenWrapper from '../components/ScreenWrapper';
import { colors } from '../utils/colors';
import Card from '../components/Card';
import { formatCurrency } from '../utils/helpers';

const screenWidth = Dimensions.get('window').width;

export default function AnalyticsScreen() {
    const { transactions } = useContext(ExpenseContext);

    // Filter only expenses
    const expenses = transactions.filter(t => t.type === 'Expense');

    // Aggregate expenses by category
    const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
    }, {});

    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

    // Prepare data for the chart
    const predefinedColors = ['#FF7675', '#74b9ff', '#55efc4', '#a29bfe', '#ffeaa7', '#fab1a0', '#00b894'];

    const chartData = Object.keys(categoryTotals).map((cat, index) => ({
        name: cat,
        amount: categoryTotals[cat],
        color: predefinedColors[index % predefinedColors.length],
        legendFontColor: colors.textSecondary,
        legendFontSize: 12,
    }));

    // Sort by amount descending
    chartData.sort((a, b) => b.amount - a.amount);

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Analytics</Text>

                {chartData.length > 0 ? (
                    <>
                        <View style={styles.chartContainer}>
                            <PieChart
                                data={chartData}
                                width={screenWidth - 32}
                                height={220}
                                chartConfig={{
                                    backgroundColor: "#ffffff",
                                    backgroundGradientFrom: "#ffffff",
                                    backgroundGradientTo: "#ffffff",
                                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                                }}
                                accessor={"amount"}
                                backgroundColor={"transparent"}
                                paddingLeft={"15"}
                                absolute={false}
                            />
                        </View>

                        <Text style={styles.breakdownTitle}>Category Breakdown</Text>
                        {chartData.map((item) => (
                            <Card key={item.name} style={styles.categoryCard}>
                                <View style={styles.row}>
                                    <View style={styles.categoryInfo}>
                                        <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                                        <Text style={styles.categoryName}>{item.name}</Text>
                                    </View>
                                    <View>
                                        <Text style={styles.categoryAmount}>{formatCurrency(item.amount)}</Text>
                                        <Text style={styles.categoryPercent}>
                                            {((item.amount / totalExpense) * 100).toFixed(1)}%
                                        </Text>
                                    </View>
                                </View>
                            </Card>
                        ))}
                    </>
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No data available</Text>
                        <Text style={styles.emptySub}>Add some expenses to see analytics.</Text>
                    </View>
                )}
            </ScrollView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginVertical: 20,
    },
    chartContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    breakdownTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 10,
    },
    categoryCard: {
        padding: 15,
        marginVertical: 5,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    categoryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    colorDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 10,
    },
    categoryName: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.textPrimary,
    },
    categoryAmount: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'right',
        color: colors.textPrimary,
    },
    categoryPercent: {
        fontSize: 12,
        color: colors.textSecondary,
        textAlign: 'right',
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textSecondary,
    },
    emptySub: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 5,
    },
});
