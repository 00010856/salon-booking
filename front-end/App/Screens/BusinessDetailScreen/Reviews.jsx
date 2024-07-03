import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import Colors from '../../Utils/Colors';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';

const StarRating = ({ rating }) => {
  const totalStars = 5;
  const filledStars = Math.round(rating);
  const emptyStars = totalStars - filledStars;

  return (
    <View style={{ flexDirection: 'row' }}>
      {[...Array(filledStars)].map((_, index) => (
        <Ionicons key={index} name="star" size={20} color={Colors.PRIMARY} style={{ marginRight: 2 }} />
      ))}
      {[...Array(emptyStars)].map((_, index) => (
        <Ionicons key={index + filledStars} name="star-outline" size={20} color={Colors.PRIMARY} style={{ marginRight: 2 }} />
      ))}
    </View>
  );
};

const Reviews = ({ businessid }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const reviewsQuery = query(
          collection(db, 'Review'),
          where('businessId', '==', businessid)
        );
        const querySnapshot = await getDocs(reviewsQuery);
        const fetchedReviews = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setReviews(fetchedReviews);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [businessid]);

  const renderReviewItem = ({ item }) => {
    return (
      <View style={styles.reviewItem}>
        <View style={styles.userInfoContainer}>
          <FontAwesome5 name="user-circle" size={40} color={Colors.GRAY} style={styles.userIcon} />
          <View style={styles.userInfo}>
            <Text style={styles.username}>{item.userName}</Text>
            <StarRating rating={item.rating} />
            <Text style={styles.date}>{item.createdAt.toDate().toLocaleDateString()}</Text>
          </View>
        </View>
        <Text style={styles.reviewText}>{item.reviewText}</Text>
        <Text style={styles.serviceName}>Service : {item.serviceName}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {reviews.length > 0 ? (
        <FlatList
          data={reviews}
          keyExtractor={item => item.id}
          renderItem={renderReviewItem}
        />
      ) : (
        <Text style={styles.noReviewsText}>
          No reviews found for this business
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewItem: {
    backgroundColor: Colors.WHITE,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userIcon: {
    marginRight: 10,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
    color: Colors.BLACK,
  },
  date: {
    fontFamily: 'Verdana',
    fontSize: 14,
    color: Colors.GRAY,
    marginTop: 5
  },
  reviewText: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginBottom: 5,
  },
  serviceName: {
    fontFamily: 'Verdana',
    fontSize: 12,
    color: Colors.GRAY,
  },
  noReviewsText: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginTop: 10,
  },
});

export default Reviews;
