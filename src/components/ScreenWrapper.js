import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar, Platform, View } from 'react-native';
import { colors } from '../utils/colors';

// Reusable wrapper to ensure content stays within safe areas (not covered by notch or status bar)
export default function ScreenWrapper({ children }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {children}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        // Add padding for Android status bar
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    content: {
        flex: 1,
        paddingHorizontal: 16, // Global horizontal padding
    }
});
