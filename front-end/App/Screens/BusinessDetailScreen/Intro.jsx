import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Utils/Colors'; 
import Heading from '../../Components/Heading';

export default function Intro({ business }) {
  const navigation = useNavigation();
  const [iconColor, setIconColor] = useState(Colors.SECONDARY);

  useEffect(() => {
    const determineIconColor = () => {
      setIconColor(Colors.SECONDARY); 
    };

    determineIconColor();
  }, [business]);

  return (
    <View>
      <View
        style={{
          position: 'absolute',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          padding: 20,
          paddingTop: 198,
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-outline" size={30} color={iconColor} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="heart-outline" size={30} color={iconColor} />
        </TouchableOpacity>
      </View>
      <Image
        source={{ uri: business.imageUrl }}
        style={{
          width: '100%',
          height: 250,
        }}
      />
      <View style={{
        padding: 20,
        backgroundColor: Colors.WHITE,
      }}>
        <Text style={{
            fontFamily: 'Verdana',
            fontSize: 20,
            fontWeight: 'bold'
        }}>{business.name}</Text>
        <Text style={{
            fontFamily: 'Verdana',
            fontSize: 15,
            marginTop: 5,
        }}>{business.address}</Text>
      </View>
    </View>
  );
}
