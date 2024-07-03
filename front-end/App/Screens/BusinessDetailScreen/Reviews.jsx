import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import Colors from '../../Utils/Colors';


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
        console.log("Query Snapshot:", querySnapshot); // Log the query snapshot for debugging
        const fetchedReviews = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        console.log("Fetched Reviews:", fetchedReviews); // Log fetched reviews for debugging
        setReviews(fetchedReviews);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        // Handle error state or display error message
      } finally {
        setLoading(false);
      }
    };
  
    fetchReviews();
  }, [businessid]);
  
  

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
          renderItem={({ item }) => (
            <View style={styles.reviewItem}>
              <Text>{item.reviewText}</Text>
              {/* Render other review details as needed */}
            </View>
          )}
        />
      ) : (
        <Text>No reviews found for this business</Text>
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
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.LIGHT_GRAY,
    marginBottom: 10,
  },
});

export default Reviews;
