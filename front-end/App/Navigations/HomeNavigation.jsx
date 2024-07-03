import { View, Text } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../Screens/HomeScreen/HomeScreen';
import BusinessListByCategory from '../Screens/BusinessListByCategoryScreen/BusinessListByCategoryScreen';
import CategoryListScreen from '../Screens/CategoryListScreen/CategoryListScreen';
import BusinessDetailScreen from '../Screens/BusinessDetailScreen/BusinessDetailScreen';
import BookingScreen from '../Screens/BookingScreen/BookingScreen';
import FavoriteScreen from '../Screens/FavoriteScreen/FavoriteScreen';
import ReviewScreen from '../Screens/BookingScreen/ReviewScreen';

const Stack = createStackNavigator();

export default function HomeNavigation() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name='home' component={HomeScreen} />
      <Stack.Screen name='business-list' component={BusinessListByCategory} />
      <Stack.Screen name='category-list' component={CategoryListScreen} />
      <Stack.Screen name='business-detail' component={BusinessDetailScreen} />
      <Stack.Screen name='booking' component={BookingScreen} />
      <Stack.Screen name='favorite' component={FavoriteScreen} />
      <Stack.Screen name='review' component={ReviewScreen} />
    </Stack.Navigator>
  );
}
