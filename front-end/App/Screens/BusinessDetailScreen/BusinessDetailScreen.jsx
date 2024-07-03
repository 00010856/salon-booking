import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { doc, getDoc } from 'firebase/firestore';
import Colors from '../../Utils/Colors';
import { db } from '../../Configs/FirebaseConfig';
import Intro from './Intro';
import Detail from './Detail';
import Services from './Services';
import Reviews from './Reviews';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

export default function BusinessDetailScreen() {
  const { businessid } = useLocalSearchParams();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getBusinessDetailById = async () => {
      if (!businessid) return; // Return early if no businessid
      setLoading(true);
      console.log("Fetching business details for businessid:", businessid); // Log fetching operation

      const docRef = doc(db, 'BusinessList', businessid);
      try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setBusiness({ id: businessid, ...docSnap.data() }); // Ensure businessid is included
        } else {
          console.log("No such document");
        }
      } catch (error) {
        console.error("Error fetching business details:", error); // Log error if Firestore query fails
      } finally {
        setLoading(false);
      }
    };

    getBusinessDetailById();
  }, [businessid]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={'large'} color={Colors.PRIMARY} />
      </View>
    );
  }

  if (!business) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No such business found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Intro */}
      <Intro business={business} />

      {/* Tab Navigator */}
      <Tab.Navigator
        tabBarOptions={{
          activeTintColor: Colors.PRIMARY,
          inactiveTintColor: Colors.GRAY,
          labelStyle: { fontSize: 16, fontWeight: 'bold' },
          indicatorStyle: { backgroundColor: Colors.PRIMARY },
        }}
      >
        <Tab.Screen name="Services">
          {() => <Services business={business} businessid={businessid} />}
        </Tab.Screen>
        <Tab.Screen name="Details">
          {() => <Detail business={business} />}
        </Tab.Screen>
        <Tab.Screen name="Reviews">
          {() => <Reviews business={business} businessid={businessid} />}
        </Tab.Screen>
      </Tab.Navigator>
    </View>
  );
}
