import { View, Text } from 'react-native'
import React from 'react'
import ActionButton from './ActionButton'
import Colors from '../../Utils/Colors'

export default function Detail({business}) {
  return (
    <View>
      {/* About Section */}
      <View style={{
        padding: 20,
        backgroundColor: Colors.WHITE,
      }}>
        <Text style={{
            fontFamily: 'Verdana',
            fontSize: 18,
            fontWeight: 'bold'
        }}>About</Text>
        <Text style={{
            fontFamily: 'Verdana',
            lineHeight: 25,
            marginTop: 5
        }}>{business?.about}</Text>
      </View>
      {/* Action Button */}
      <ActionButton business={business} />
    </View>
  )
}