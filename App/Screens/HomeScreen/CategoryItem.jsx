import { View, Text, Image } from 'react-native'
import React from 'react'
import Colors from '../../Utils/Colors'

export default function CategoryItem({category}) {
  return (
    <View>
        <View style = {{padding: 15, 
            backgroundColor:Colors.ICON,
            borderRadius: 99,
            marginRight: 15,
            alignItems: 'center'}}>
            <Image source={category.icon} //{{uri:category.icon}} 
            style={{width: 40, height: 40}}/>
        </View>
        <Text style={{
            fontSize: 10,
            fontFamily: 'Verdana',
            textAlign: 'center',
            marginTop: 5
        }}>{category.name}</Text>
    </View>
  )
}