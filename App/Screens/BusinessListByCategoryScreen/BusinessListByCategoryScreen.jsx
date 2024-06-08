import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons'
import Colors from '../../Utils/Colors';
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import { businessList } from './../HomeScreen/PopularBusiness';

export default function BusinessListByCategoryScreen() {
  
  const param = useRoute().params;
  const navigation = useNavigation();

  useEffect(() => {
    console.log("Category",param.category);
  }, [])
 

{/*
  const getBusinessByCategory = async () => {
    const q = query(collection(db, 'BusinessList'), where("category", '==', category));
    const querySnapshot = await getDocs(q);
    
    querySnapshot.forEach(doc => {
      console.log(doc(data()));
    });
  };
*/}
  
  return (
    <View style={{padding: 20, paddingTop: 60}}>
      <TouchableOpacity style={{display:'flex', flexDirection: 'row', gap: 10, alignItems: 'center'}}
      onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back-outline" size={30} color="black"/>
        <Text style={{fontSize: 15, fontFamily: 'Verdana', fontWeight: 'bold'}}>{param.category}</Text>
      </TouchableOpacity>
    </View>
  )
}