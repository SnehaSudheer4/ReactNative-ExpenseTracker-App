import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

// Import Screens
import HomeScreen from '../screens/HomeScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import AddTransactionScreen from '../screens/AddTransactionScreen';
import TransactionListScreen from '../screens/TransactionListScreen';
import ProfileScreen from '../screens/ProfileScreen';

// Import Colors
import { colors } from '../utils/colors';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarActiveTintColor: colors.primary,
                    tabBarInactiveTintColor: colors.textSecondary,
                    tabBarStyle: {
                        backgroundColor: '#ffffff',
                        borderTopWidth: 0,
                        elevation: 10,
                        height: 70,
                        paddingBottom: 8,
                        paddingTop: 8,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                    },
                    tabBarLabelStyle: {
                        fontSize: 10,
                        fontWeight: '600'
                    },
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === 'Home') {
                            iconName = focused ? 'home' : 'home-outline';
                        } else if (route.name === 'Analytics') {
                            iconName = focused ? 'pie-chart' : 'pie-chart-outline';
                        } else if (route.name === 'Add') {
                            return (
                                <View style={{
                                    top: -20,
                                    width: 60,
                                    height: 60,
                                    borderRadius: 30,
                                    backgroundColor: colors.primary,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    elevation: 5,
                                    shadowColor: colors.primary,
                                    shadowOpacity: 0.3,
                                    shadowRadius: 5,
                                    shadowOffset: { width: 0, height: 4 }
                                }}>
                                    <Ionicons name="add" size={32} color="#fff" />
                                </View>
                            );
                        } else if (route.name === 'Transactions') {
                            iconName = focused ? 'list' : 'list-outline';
                        } else if (route.name === 'Profile') {
                            iconName = focused ? 'person' : 'person-outline';
                        }

                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} />
                <Tab.Screen name="Transactions" component={TransactionListScreen} />

                {/* Middle 'Add' Button */}
                <Tab.Screen
                    name="Add"
                    component={AddTransactionScreen}
                    options={{
                        tabBarLabel: () => null, // Hide label for Add button
                    }}
                />

                <Tab.Screen name="Analytics" component={AnalyticsScreen} />
                <Tab.Screen name="Profile" component={ProfileScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}
