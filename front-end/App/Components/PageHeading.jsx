import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../Utils/Colors'
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';



export default function PageHeading({title}) {
    const navigation = useNavigation();
  
    return (
    <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
    >
          <Ionicons name="arrow-back-outline" size={30} color="white" />
          <Text style={styles.titleText}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = {
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
    },
    titleText: {
        fontSize: 18,
        fontFamily: 'Verdana',
        fontWeight: 'bold',
        color: Colors.WHITE,
        marginLeft: 10,
      },
}