import { View, Text, Button, ScrollView } from 'react-native'
import React, { useContext } from 'react'
import { client } from '../../Utils/KindConfig';
import { AuthContext } from '../../../App';
import Header from '../../Components/Header';
import Slider from './Slider';
import Category from './Category';
import PopularBusiness from './PopularBusiness';

export default function HomeScreen() {
  
  const {auth,setAuth} = useContext(AuthContext)

  return (
    <ScrollView style={{padding: 20, marginTop: 25}}>
      {/* Header */}
      <Header/>
      {/* Slider */}
      <Slider/>
      {/* Category */}
      <Category/>
      {/* Slon list */}
      <PopularBusiness/>

      <View style = {{height: 50}}>

      </View>
    </ScrollView>
  )
}