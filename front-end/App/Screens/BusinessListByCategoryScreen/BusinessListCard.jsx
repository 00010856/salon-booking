import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import Colors from '../../Utils/Colors';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function BusinessListCard({ business, fontFamily }) {
  const [loading, setLoading] = useState(true); 
  const navigation = useNavigation();

  return (
    <TouchableOpacity style={{
      padding: 10,
      margin: 10,
      borderRadius: 15,
      backgroundColor: Colors.WHITE,
      flexDirection: 'row',
      alignItems: 'center',
    }}
    onPress={() => navigation.navigate('business-detail', { businessid: business.id })}
    >
      <View style={{ marginRight: 10 }}>
        <Image
          source={{uri:business.imageUrl}}
          style={styles.image}
          resizeMode="cover"
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
        />
      </View>
      <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'center' }}>
        <Text style={{
          fontFamily: 'Verdana',
          fontWeight: 'bold',
          fontSize: 18,
          marginBottom: 5,
        }}>{business.name}</Text>
        <Text style={{
          fontFamily: 'Verdana',
          fontSize: 15,
          color: Colors.GRAY,
          marginBottom: 5,
        }}>{business.address}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
          <Image
            source={require('./../../../assets/images/star.png')}
            style={{ width: 15, height: 15, marginRight: 5 }}
          />
          <Text style={{ fontFamily: 'Verdana' }}>4.5</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 120,
    height: 120,
    borderRadius: 15,
  },
});
