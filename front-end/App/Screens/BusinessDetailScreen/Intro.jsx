import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Text, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Utils/Colors';
import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import { client } from '../../Utils/KindConfig';

export default function Intro({ business }) {
  const navigation = useNavigation();
  const [isFavorite, setIsFavorite] = useState(false);
  const [iconColor, setIconColor] = useState(Colors.SECONDARY);

  useEffect(() => {
    const determineIconColor = () => {
      setIconColor(Colors.SECONDARY);
    };

    determineIconColor();
  }, [business]);

  useEffect(() => {
    checkIfFavorite();
  }, [business]);

  const checkIfFavorite = async () => {
    try {
      const user = await client.getUserDetails();

      if (!user || !user.email) {
        Alert.alert('Error', 'User not logged in or invalid user data');
        return;
      }

      if (!business || !business.id) {
        Alert.alert('Error', 'Invalid business data');
        return;
      }

      const favoriteRef = doc(db, 'Favorite', `${user.email}_${business.id}`);
      const favoriteDoc = await getDoc(favoriteRef);
      setIsFavorite(favoriteDoc.exists());
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const handleToggleFavorite = async () => {
    try {
      const user = await client.getUserDetails();

      if (!user || !user.email) {
        Alert.alert('Error', 'User not logged in or invalid user data');
        return;
      }

      if (!business || !business.id) {
        Alert.alert('Error', 'Invalid business data');
        return;
      }

      const favoriteRef = doc(db, 'Favorite', `${user.email}_${business.id}`);

      if (isFavorite) {
        await deleteDoc(favoriteRef);
      } else {
        await setDoc(favoriteRef, {
          businessId: business.id,
          userEmail: user.email,
          businessName: business.name,
          businessImageUrl: business.imageUrl,
          businessAddress: business.address,
        });
      }

      setIsFavorite(!isFavorite);
    } catch (error) {
      Alert.alert('Error', 'Failed to update favorite status');
    }
  };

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
        <TouchableOpacity onPress={handleToggleFavorite}>
          <Ionicons name={isFavorite ? 'heart-sharp' : 'heart-outline'} size={30} color={iconColor} />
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
