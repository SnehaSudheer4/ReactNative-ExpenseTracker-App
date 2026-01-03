import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

// Simple implementation of a Card component with shadow
export default function Card({ children, style }) {
    return (
        <View style={[styles.card, style]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        // iOS Shadow properties
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        // Android Elevation
        elevation: 3,
    },
});
