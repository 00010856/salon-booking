import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import { client } from '../../Utils/KindConfig';
import PageHeading from '../../Components/PageHeading';
import Colors from '../../Utils/Colors';
import { Ionicons } from '@expo/vector-icons';
import EditReviewModal from './EditReviewModal';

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

export default function ReviewScreen() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userDetail, setUserDetail] = useState(null);
  const [error, setError] = useState(null);
  const [editReviewModalVisible, setEditReviewModalVisible] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    getUserDetails();
  }, []);

  useEffect(() => {
    if (userDetail) {
      getUserReviews();
    }
  }, [userDetail]);

  const getUserDetails = async () => {
    try {
      const user = await client.getUserDetails();
      setUserDetail(user);
    } catch (error) {
      console.error('Error fetching user details:', error);
      setError('Error fetching user details. Please try again later.');
    }
  };

  const getUserReviews = async () => {
    if (!userDetail?.email) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const reviewsQuery = query(
        collection(db, 'Review'),
        where('userEmail', '==', userDetail.email)
      );
      const querySnapshot = await getDocs(reviewsQuery);
      const userReviews = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setReviews(userReviews);
    } catch (error) {
      console.error('Error fetching user reviews:', error);
      setError('Error fetching reviews. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const reloadReviews = () => {
    getUserReviews(); 
  };

  const handleEditReview = (review) => {
    setSelectedReview(review); // Set selected review for editing
    setEditReviewModalVisible(true); // Open EditReviewModal
  };

  const handleDeleteReview = async (reviewId) => {
    // Confirm deletion
    Alert.alert(
      'Delete Review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              // Ensure reviewId is defined and valid
              if (!reviewId) {
                throw new Error('Invalid reviewId');
              }
  
              // Delete review from Firestore
              await deleteDoc(doc(db, 'Review', reviewId));
  
              // Update local state to remove the deleted review
              setReviews(prevReviews => prevReviews.filter(review => review.id !== reviewId));
  
              console.log('Review deleted successfully');
            } catch (error) {
              console.error('Error deleting review:', error);
              Alert.alert('Error', 'Failed to delete review. Please try again later.');
            }
          },
          style: 'destructive'
        }
      ]
    );
  };
  

  const renderReviewItem = ({ item }) => {
    // Determine if the review has been edited
    const isEdited = !!item.updatedAt && item.createdAt.toMillis() !== item.updatedAt.toMillis();
  
    return (
      <View style={styles.reviewItem}>
        <Text style={styles.businessName}>{item.businessName}</Text>
        <Text style={styles.serviceText}>{item.serviceName}</Text>
        <Text style={styles.reviewText}>
          {item.reviewText}
          {isEdited && <Text style={styles.editedText}> (edited)</Text>}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <StarRating rating={item.rating} />
        </View>
        <Text style={styles.date}>{item.createdAt.toDate().toLocaleDateString()}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.editButton} onPress={() => handleEditReview(item)}>
            <Ionicons name="pencil-outline" size={24} color={Colors.SECONDARY} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteReview(item.id)}>
            <Ionicons name="trash-outline" size={24} color={Colors.SECONDARY} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  
  
  return (
    <View style={styles.container}>
          <View style={styles.headerContainer}>
        <PageHeading title="My Bookings" />
        <TouchableOpacity onPress={reloadReviews}>
          {loading ? (
            <ActivityIndicator size="small" color={Colors.WHITE} />
          ) : (
            <Ionicons name="refresh-outline" size={30} color={Colors.WHITE} />
          )}
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.PRIMARY}
            style={{ marginTop: '60%' }}
          />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : reviews.length > 0 ? (
          <FlatList
            data={reviews}
            keyExtractor={item => item.id}
            renderItem={renderReviewItem}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <Text style={styles.noReviewsText}>No Reviews Found</Text>
        )}
      </View>

      {/* Render EditReviewModal */}
      <EditReviewModal
        visible={editReviewModalVisible}
        onClose={() => {
          setEditReviewModalVisible(false);
          setSelectedReview(null);
        }}
        review={selectedReview} // Pass selected review for editing
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
  },
  headerContainer: {
    backgroundColor: Colors.PRIMARY,
    paddingTop: 58,
    paddingHorizontal: 20,
    paddingBottom: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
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
  businessName: {
    fontFamily: 'Verdana',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: Colors.PRIMARY,
  },
  serviceText: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold'
  },
  reviewText: {
    fontFamily: 'Verdana',
    fontSize: 16,
  },
  rating: {
    fontFamily: 'Verdana',
    fontSize: 14,
    color: Colors.GRAY,
    marginLeft: 5,
    marginBottom: 5,
  },
  date: {
    fontFamily: 'Verdana',
    fontSize: 14,
    color: Colors.GRAY,
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  editButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
  deleteButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: Colors.LIGHT_GRAY,
    borderRadius: 5,
  },
  noReviewsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.GRAY,
    marginTop: '50%',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.RED,
    marginTop: '50%',
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  editedText: {
    color: Colors.GRAY,
    marginLeft: 5,
    fontSize: 16,
    fontFamily: 'Verdana'
  },
});
