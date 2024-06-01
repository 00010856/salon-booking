import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { collection, query, getDocs } from 'firebase/firestore'
import { db } from './../../Configs/FirebaseConfig'

export default function Slider() {
  
  const [sliderList,setSliderList] = useState([]);
  
  useEffect(() => {
      GetSliderList();
  },[]);
  
  const GetSliderList = async() => {
    setSliderList([]); //set slider list empty initially
    const q = query(collection(db, 'Slider'));
    const querySnapshot = await getDocs(q)

    querySnapshot.forEach((doc) => {
      console.log(doc.data());
      setSliderList(prev => [...prev, doc.data()]);
    })
  }
  
    return (
    <View>
      <Text style={{
        fontFamily: 'Verdana', fontWeight: 'bold', padding: 20
      }}>
        #Specials offer
      </Text>

      <FlatList
        data = {sliderList}
        horizontal = {true}
        style ={{padding: 20}}
        renderItem={({item,index}) => (
            <Image source={{uri:item.imageUrl}}
            style={{
              width: 300,
              height: 160,
              borderRadius: 15,
              marginRight: 20
            }}/>
        )}
      />
    </View>
  )
}