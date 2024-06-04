import { View, Text, Button } from 'react-native'
import React, { useContext } from 'react'
import { client } from '../../Utils/KindConfig';
import { AuthContext } from '../../../App';
import Header from '../../Components/Header';
import Slider from './Slider';
import Category from './Category';

export default function HomeScreen() {
  
  const {auth,setAuth} = useContext(AuthContext)

  return (
    <View style={{padding: 20, marginTop: 25}}>
      {/* Header */}
      <Header/>
      {/* Slider */}
      <Slider/>
      {/* Category */}
      <Category/>
      {/* Slon list */}
    </View>
  )
}