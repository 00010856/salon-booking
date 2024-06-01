import { View, Text, Button } from 'react-native'
import React, { useContext } from 'react'
import { client } from '../../Utils/KindConfig';
import { AuthContext } from '../../../App';
import Header from '../../Components/Header';
import Slider from './Slider';

export default function HomeScreen() {
  
  const {auth,setAuth} = useContext(AuthContext)
  
  const handleLogout = async () => {
    const loggedOut = await client.logout();
    if (loggedOut) {
      setAuth(false);
    }
  };
  
  return (
    <View style={{padding: 20, marginTop: 25}}>
      {/* Header */}
      <Header/>
      {/* Slider */}
      <Slider/>
      {/* Category */}
      {/* Slon list */}
    </View>
  )
}