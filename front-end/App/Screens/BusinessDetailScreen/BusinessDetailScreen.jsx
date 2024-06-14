import { View, Text, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams } from 'expo-router'
import { doc, getDoc } from 'firebase/firestore';
import Colors from '../../Utils/Colors';
import { db } from '../../Configs/FirebaseConfig';
import Intro from './Intro';

export default function BusinessDetailScreen() {
    const { businessid } = useLocalSearchParams();
    const [business, setBusiness] = useState();
    const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      console.log("businessid:", businessid); // Log the businessid
      GetBusinessDetailById();
    }, []);
  
    const GetBusinessDetailById = async () => {
      if (!businessid) return; // Return early if no businessid
      setLoading(true)
      console.log("Fetching business details for businessid:", businessid); // Log fetching operation
  
      const docRef = doc(db, 'BusinessList', businessid);
      try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          console.log("Document data:", docSnap.data()); // Log document data if it exists
          setBusiness(docSnap.data());
          setLoading(false)
        } else {
          console.log("No such document");
          setLoading(false)
        }
      } catch (error) {
        console.error("Error fetching business details:", error); // Log error if Firestore query fails
      }
    };
  
    return (
        <View>
          {loading ? (
            <ActivityIndicator
            size={'large'}
            color={Colors.PRIMARY}
            style={{marginTop: '70%'}}
            />
          ) : business ? (
            <View>
              {/* Intro */}
              <Intro business={business}/>
              {/* Tab */}

            </View>
          ) : (
            <Text>No such business found</Text>
          )}
        </View>
      );
}      
  