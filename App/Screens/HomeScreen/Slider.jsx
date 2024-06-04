import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { collection, query, getDocs } from 'firebase/firestore'
import { db } from './../../Configs/FirebaseConfig'

import SliderImage1 from './../../../assets/images/ozbechka.jpg'
import SliderImage2 from './../../../assets/images/inhype.jpg'
import SliderImage3 from './../../../assets/images/forme.jpg'

export default function Slider() {
  
  {/* const [sliderList,setSliderList] = useState([]);
  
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
*/}

const sliderList = [
  {
    id: 1,
    name: 'Slider 1',
    image: SliderImage1
  },
  {
    id: 2,
    name: 'Slider 2',
    image: SliderImage2,
  },
  {
    id: 3,
    name: 'Slider 3',
    image: SliderImage3
  }
]

    return (
    <View>
      <Text style={{
        fontFamily: 'Verdana', fontWeight: 'bold', padding: 20, 
        paddingLeft: 20, paddingTop: 20
      }}>
        #Specials offer
      </Text>
      <FlatList
        data = {sliderList}
        horizontal = {true}
        showsHorizontalScrollIndicator = {false}
        renderItem={({item, index}) => (
          <Image source={item.image}  // {{uri:item.imageUrl}}
          style={{ width: 350, height: 120, borderRadius: 15, marginRight: 20 }}
           /> 
        )}
      />
    </View>
  )
}