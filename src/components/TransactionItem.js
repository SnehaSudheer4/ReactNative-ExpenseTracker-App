import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../utils/colors';
import { formatCurrency, formatDate } from '../utils/helpers';

const getCategoryIcon = (category) => {
    switch (category) {
        case 'Food': return 'fast-food';
        case 'Travel': return 'airplane';
        case 'Shopping': return 'cart';
        case 'Bills': return 'receipt';
        case 'Salary': return 'cash';
        case 'Health': return 'medkit';
        case 'Entertainment': return 'film';
        default: return 'pricetag';
    }
};

export default function TransactionItem({ item, onDelete }) {
    const isIncome = item.type === 'Income';

    const handleDelete = () => {
        Alert.alert(
            "Delete Transaction",
            "Are you sure you want to delete this transaction?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: () => onDelete(item.id) }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <View style={[
                styles.iconContainer,
                { backgroundColor: isIncome ? '#E6F7F2' : '#FDE8E8' } // Light background for icon based on type
            ]}>
                <Ionicons
                    name={getCategoryIcon(item.category)}
                    size={24}
                    color={isIncome ? colors.income : colors.expense}
                />
            </View>

            <View style={styles.contentContainer}>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.date}>{formatDate(item.date)}</Text>
                {item.note ? <Text style={styles.note} numberOfLines={1}>{item.note}</Text> : null}
            </View>

            <View style={styles.rightContainer}>
                <Text style={[
                    styles.amount,
                    { color: isIncome ? colors.income : colors.expense }
                ]}>
                    {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                </Text>

                {onDelete && (
                    <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
                        <Ionicons name="trash-outline" size={18} color={colors.textSecondary} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
        elevation: 1, // Subtle shadow for Android
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    contentContainer: {
        flex: 1,
    },
    category: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    date: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    note: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
        fontStyle: 'italic',
    },
    rightContainer: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    deleteButton: {
        padding: 4,
    }
});
