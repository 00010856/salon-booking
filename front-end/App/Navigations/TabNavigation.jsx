import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../Screens/HomeScreen/HomeScreen';
import BookingScreen from '../Screens/BookingScreen/BookingScreen';
import ProfileScreen from '../Screens/ProfileScreen/ProfileScreen';
import Colors from '../Utils/Colors';
import { Ionicons } from '@expo/vector-icons';
import HomeNavigation from './HomeNavigation';
import FavoriteScreen from '../Screens/FavoriteScreen/FavoriteScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator screenOptions={{
      headerShown: false, 
      tabBarActiveTintColor: Colors.PRIMARY}}>
        <Tab.Screen name='home' component={HomeNavigation}
            options={{
              tabBarIcon:({color, size}) => (
                <Ionicons name="home" size={24} color={color} />
              ),
              tabBarLabel: ({color}) => (
                <Text style={{color: color, fontFamily: 'Verdana'}}>Home</Text>
              )
            }}
        />
        <Tab.Screen name='Booking' component={BookingScreen}
            options={{
              tabBarIcon:({color, size}) => (
                <Ionicons name="book" size={24} color={color} />
              ),
              tabBarLabel: ({color}) => (
                <Text style={{color: color, fontFamily: 'Verdana'}}>Booking</Text>
              )
            }}
        />
        <Tab.Screen name='Favorite' component={FavoriteScreen}
            options={{
              tabBarIcon:({color, size}) => (
                <Ionicons name="heart-outline" size={24} color={color} />
              ),
              tabBarLabel: ({color}) => (
                <Text style={{color: color, fontFamily: 'Verdana'}}>Favorite</Text>
              )
            }}
        />
        <Tab.Screen name='profile' component={ProfileScreen}
            options={{
              tabBarIcon:({color, size}) => (
                <Ionicons name="person" size={24} color={color} />
              ),
              tabBarLabel: ({color}) => (
                <Text style={{color: color, fontFamily: 'Verdana'}}>Profile</Text>
              )
            }}
        />
    </Tab.Navigator>
  )
}