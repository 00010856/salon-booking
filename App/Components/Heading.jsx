import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Colors from '../Utils/Colors'

export default function Heading({text, isVewAll=false}) {
  return (
    <View style={styles.container}>
      <Text style = {styles.heading}>
        {text}
      </Text>
      {isVewAll && <Text style={{color: Colors.PRIMARY, marginRight: 10}}>View All</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
    heading: {
        fontFamily: 'Verdana',
        fontWeight: 'bold',
        padding: 20, 
        paddingLeft: 10,
        paddingTop: 20,
    },
    container: {    
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
})