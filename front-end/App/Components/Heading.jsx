import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../Utils/Colors'

export default function Heading({text, isVewAll=false, onPressViewAll}) {
  return (
    <View style={styles.container}>
      <Text style = {styles.heading}>
        {text}
      </Text>
      {isVewAll && <TouchableOpacity onPress={onPressViewAll}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>}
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
    },
    viewAllText: {
      color: Colors.PRIMARY
    }
})