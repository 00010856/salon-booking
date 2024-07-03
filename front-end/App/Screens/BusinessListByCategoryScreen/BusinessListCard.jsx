import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import Colors from '../../Utils/Colors';
import { useNavigation, useRoute } from '@react-navigation/native';
import { collection, query, where, getDocs } from 'firebase/firestore'; 
import { db } from '../../Configs/FirebaseConfig';

export default function BusinessListCard({ business, fontFamily }) {
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(null); 
  const [numberOfRatings, setNumberOfRatings] = useState(0); 
  const navigation = useNavigation();

  useEffect(() => {
    fetchAverageRating();
  }, []);

  const fetchAverageRating = async () => {
    try {
      const reviewQuery = query(
        collection(db, 'Review'),
        where('businessId', '==', business.id)
      );
      const querySnapshot = await getDocs(reviewQuery);

      let totalRating = 0;
      querySnapshot.forEach(reviewDoc => {
        const reviewData = reviewDoc.data();
        totalRating += reviewData.rating;
      });
      const avgRating = querySnapshot.size > 0 ? totalRating / querySnapshot.size : 0;

      setAverageRating(avgRating);
      setNumberOfRatings(querySnapshot.size); // Set number of ratings
    } catch (error) {
      console.error('Error fetching average rating:', error);
      setAverageRating(0); 
      setNumberOfRatings(0); // Reset number of ratings in case of error
    } finally {
      setLoading(false); 
    }
  };

  return (
    <TouchableOpacity
      style={{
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
          source={{ uri: business.imageUrl }}
          style={styles.image}
          resizeMode="cover"
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
        />
      </View>
      <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'center' }}>
        <Text
          style={{
            fontFamily: 'Verdana',
            fontWeight: 'bold',
            fontSize: 18,
            marginBottom: 5,
          }}
        >
          {business.name}
        </Text>
        <Text
          style={{
            fontFamily: 'Verdana',
            fontSize: 15,
            color: Colors.GRAY,
            marginBottom: 5,
          }}
        >
          {business.address}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
          <Image
            source={require('./../../../assets/images/star.png')}
            style={{ width: 15, height: 15, marginRight: 5 }}
          />
          <Text style={{ fontFamily: 'Verdana' }}>
            {averageRating !== null ? `${averageRating.toFixed(1)} (${numberOfRatings})` : '0 (0)'}
          </Text>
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
