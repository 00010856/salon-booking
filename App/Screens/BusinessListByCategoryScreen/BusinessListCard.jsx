import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'
import Colors from '../../Utils/Colors'

export default function BusinessListCard({ business, fontFamily }) {
  return (
    <View style = {{
        padding: 10,
        margin: 10,
        borderRadius: 15,
        backgroundColor: Colors.WHITE,
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        marginLeft: 0,
        marginRight: 0
    }}>
      <Image source={business.image}
             style={styles.image}
             resizeMode="cover"
      />
      <View style={{flex: 1, gap: 7}}>
        <Text style={{
            fontFamily: 'Verdana',
            fontWeight: 'bold',
            fontSize: 18
            }}>{business.name}</Text>
        <Text style={{
            fontFamily: 'Verdana',
            fontSize: 15,
            color: Colors.GRAY,
        }}
        >{business.address}</Text>
        <View style ={{display: 'flex', flexDirection: 'row', gap: 5}}>
            <Image source={require('./../../../assets/images/star.png')}
                style = {{
                    width: 15,
                    height: 15
                }}
            />
            <Text style = {{fontFamily: 'Verdana'}}>4.5</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    image: {
        width: 120,
        height: 120,
        borderRadius: 15,
        marginRight: 10,
      }
    });