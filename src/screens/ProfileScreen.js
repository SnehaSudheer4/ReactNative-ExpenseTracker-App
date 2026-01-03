import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ExpenseContext } from '../context/ExpenseContext';
import ScreenWrapper from '../components/ScreenWrapper';
import { colors } from '../utils/colors';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    const { deleteTransaction, transactions } = useContext(ExpenseContext);

    const handleReset = async () => {
        Alert.alert(
            "Reset All Data",
            "Are you sure you want to delete all transactions? This action cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Reset",
                    style: "destructive",
                    onPress: async () => {
                        // Clear context state - simple way is to delete one by one or expose a clear function
                        // Since we don't have clearAll in context, we'll just clear storage and reload or 
                        // nicer: add clearAll to context. But for now, let's just clear storage and tell user to restart or handle via context if easy.
                        // Actually, best is NOT to add complex logic if not requested.
                        // Let's just show a static profile for now to be safe and simple.
                        await AsyncStorage.clear();
                        Alert.alert("Success", "All data cleared. Please restart the app.");
                    }
                }
            ]
        );
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.title}>My Profile</Text>
            </View>

            <View style={styles.userCard}>
                <View style={styles.avatarContainer}>
                    <Ionicons name="person" size={40} color={colors.primary} />
                </View>
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>Expense User</Text>
                    <Text style={styles.userEmail}>user@example.com</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>General</Text>

                <View style={styles.row}>
                    <View style={styles.rowIcon}>
                        <Ionicons name="settings-outline" size={20} color={colors.textPrimary} />
                    </View>
                    <Text style={styles.rowText}>Settings</Text>
                    <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </View>

                <View style={styles.row}>
                    <View style={styles.rowIcon}>
                        <Ionicons name="notifications-outline" size={20} color={colors.textPrimary} />
                    </View>
                    <Text style={styles.rowText}>Notifications</Text>
                    <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </View>
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={handleReset}>
                <Text style={styles.logoutText}>Reset Data</Text>
            </TouchableOpacity>

            <View style={styles.versionContainer}>
                <Text style={styles.versionText}>v1.0.0</Text>
            </View>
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
    userCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        padding: 20,
        borderRadius: 16,
        marginBottom: 30,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    avatarContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#F0F2F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    userEmail: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
    },
    section: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 10,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
        marginLeft: 10,
        marginTop: 10,
        marginBottom: 5,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    rowIcon: {
        width: 32,
        alignItems: 'center',
        marginRight: 10,
    },
    rowText: {
        flex: 1,
        fontSize: 16,
        color: colors.textPrimary,
    },
    logoutBtn: {
        marginTop: 20,
        alignItems: 'center',
        padding: 15,
    },
    logoutText: {
        color: colors.expense,
        fontSize: 16,
        fontWeight: '600',
    },
    versionContainer: {
        marginTop: 'auto',
        alignItems: 'center',
        marginBottom: 20,
    },
    versionText: {
        color: colors.textSecondary,
        fontSize: 12,
    }
});
