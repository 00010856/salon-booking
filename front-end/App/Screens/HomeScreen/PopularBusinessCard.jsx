import React, { useState, useEffect } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../../Utils/Colors';
import { useNavigation } from '@react-navigation/native';
import { collection, query, where, getDocs } from 'firebase/firestore'; 
import { db } from '../../Configs/FirebaseConfig';

export default function PopularBusinessCard({ business, fontFamily }) {
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(null); 
  const [numRatings, setNumRatings] = useState(0); 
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

      // Calculate average rating and number of ratings
      let totalRating = 0;
      querySnapshot.forEach(reviewDoc => {
        const reviewData = reviewDoc.data();
        totalRating += reviewData.rating;
      });
      const avgRating = querySnapshot.size > 0 ? totalRating / querySnapshot.size : 0;

      setAverageRating(avgRating);
      setNumRatings(querySnapshot.size);
    } catch (error) {
      console.error('Error fetching average rating:', error);
      setAverageRating(0); // Handle error gracefully
      setNumRatings(0); // Reset number of ratings on error
    } finally {
      setLoading(false); 
    }
  };

  const navigateToBusinessDetail = () => {
    navigation.navigate('business-detail', { businessid: business.id });
  };

  return (
    <TouchableOpacity style={styles.cardContainer} onPress={navigateToBusinessDetail}>
      <View style={styles.imageContainer}>
        {loading && (
          <ActivityIndicator
            style={styles.activityIndicator}
            size="large"
            color={Colors.PRIMARY}
          />
        )}
        <Image
          source={{ uri: business.imageUrl }}
          style={styles.image}
          onLoad={() => setLoading(false)}
        />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={[styles.name, { fontFamily: fontFamily }]}>{business.name}</Text>
        <Text style={[styles.address, { fontFamily: fontFamily }]}>{business.address}</Text>
        <View style={styles.ratingContainer}>
          <View style={styles.ratingInnerContainer}>
            <Image
              source={require('./../../../assets/images/star.png')}
              style={styles.starIcon}
            />
            <Text style={{ fontFamily: fontFamily }}>
              {averageRating ? `${averageRating.toFixed(1)} (${numRatings})` : '0 (0)'}
            </Text>
          </View>
        </View>
        <View style={styles.categoryContainer}>
          {Array.isArray(business.category) ? (
            business.category.map((category, index) => (
              <Text key={index} style={styles.category}>{truncateText(category)}</Text>
            ))
          ) : (
            <Text style={styles.category}>{truncateText(business.category)}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginLeft: 20,
    padding: 10,
    backgroundColor: Colors.WHITE,
    borderRadius: 15,
    width: 220,
  },
  imageContainer: {
    position: 'relative',
    width: 200,
    height: 130,
    borderRadius: 15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
    position: 'absolute',
  },
  activityIndicator: {
    position: 'absolute',
    color: Colors.PRIMARY
  },
  detailsContainer: {
    marginTop: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  address: {
    fontSize: 12,
    color: Colors.GRAY,
    marginTop: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  ratingInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  starIcon: {
    width: 15,
    height: 15,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
    maxWidth: 200,
    justifyContent: 'flex-end',
  },
  category: {
    backgroundColor: Colors.PRIMARY,
    color: Colors.WHITE,
    paddingVertical: 3,
    paddingHorizontal: 6,
    fontSize: 12,
    borderRadius: 5,
    marginRight: 5,
    overflow: 'hidden',
    maxWidth: 100,
    marginBottom: 5,
  },
});

function truncateText(text, maxLength = 10) {
  if (text && text.length > maxLength) {
    return text.substring(0, maxLength - 3) + '...';
  }
  return text;
}
