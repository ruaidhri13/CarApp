import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// --- DESIGN SYSTEM (From our SRS) ---
const COLORS = {
  background: '#121212',
  surface: '#1E1E1E',
  primary: '#00E676',
  textPrimary: '#FFFFFF',
  textSecondary: '#B0B0B0',
};

// --- SCREENS ---
function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Live Map</Text>
      <Text style={styles.subtext}>Mapbox SDK will render here.</Text>
    </View>
  );
}

function EventsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Event Hub</Text>
      <Text style={styles.subtext}>Upcoming meets and cruises.</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Profile</Text>
      <View style={styles.card}>
        <Text style={styles.cardHeader}>DevTest01</Text>
        <Text style={styles.cardText}>Garage: Black '13 Audi A3 8V S Line</Text>
        <Text style={styles.cardText}>0-60 mph: --</Text>
      </View>
    </View>
  );
}

// --- NAVIGATION ---
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <NavigationContainer theme={DarkTheme}>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: { backgroundColor: COLORS.surface, borderTopWidth: 0 },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textSecondary,
          }}
        >
          <Tab.Screen name="Map" component={MapScreen} />
          <Tab.Screen name="Events" component={EventsScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  card: {
    backgroundColor: COLORS.surface,
    padding: 24,
    borderRadius: 12,
    marginTop: 16,
    width: '100%',
  },
  cardHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 4,
  }
});