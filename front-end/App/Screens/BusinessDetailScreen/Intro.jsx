import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation, useRoute } from '@react-navigation/native';

export default function Intro({business}) {
  
    const navigation = useNavigation();
    
    return (
    <View style={{ marginTop: 48}}>
     <View style={{
        position: 'absolute',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        padding: 20
     }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back-outline" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity>
            <Ionicons name="heart-outline" size={30} color="white" />
        </TouchableOpacity>
     </View>
     <Image source={{uri:business.imageUrl}}
            style={{
                width: '100%',
                height: 200,
            }}
      />
    </View>
  )
}