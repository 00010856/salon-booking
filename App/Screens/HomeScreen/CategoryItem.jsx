import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'
import Colors from '../../Utils/Colors'

export default function CategoryItem({category}) {
  return (
    <View>
        <View style = {styles.container}>
            <Image source={category.icon} //{{uri:category.icon}} 
            style={{width: 40, height: 40}}/>
                
        </View>
            <Text style={{
                fontSize: 10,
                fontFamily: 'Verdana',
                textAlign: 'center',
                marginTop: 10,
                marginLeft: -10
                }}>{category.name}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {    
        padding: 15, 
        backgroundColor:Colors.ICON,
        borderRadius: 99,
        marginRight: 15,
        objectFit: 'contain',
        justifyContent: 'center',
        alignItems: 'center',
    }
})
