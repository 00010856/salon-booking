import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform, ToastAndroid, ScrollView, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import { client } from '../../Utils/KindConfig';

const StarRating = ({ rating, onStarPress }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.starRatingContainer}>
      {stars.map((star) => (
        <TouchableOpacity
          key={star}
          onPress={() => onStarPress(star)}
          activeOpacity={0.7}
          style={styles.starContainer}
        >
          <Ionicons
            name={star <= rating ? 'star' : 'star-outline'}
            size={32}
            color={star <= rating ? '#7540F5' : '#CCCCCC'}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function ReviewModal({ visible, onClose, booking }) {
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0); // Initially no rating
  const [userDetail, setUserDetail] = useState(null);
  const [reviewAdded, setReviewAdded] = useState(false); // State for tracking review addition

  useEffect(() => {
    if (visible) {
      // Reset reviewText and rating when modal becomes visible
      setReviewText('');
      setRating(0);
    }
    getUserDetails();
  }, [visible]);

  const getUserDetails = async () => {
    try {
      const user = await client.getUserDetails(); 
      setUserDetail(user);
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  const handleAddReview = async () => {
    // Ensure all required data is defined
    if (!reviewText || !rating || !booking || !userDetail) {
      console.error("Invalid review data:", { reviewText, rating, booking });
      return;
    }

    try {
      // Construct review data object
      const reviewData = {
        bookingId: booking.businessId, 
        businessId: booking.businessid,     
        businessName: booking.businessName,
        serviceName: booking.service.ServiceName,
        userName: userDetail.given_name,
        userEmail: userDetail.email,
        reviewText,
        rating,
        createdAt: new Date(),
      };

      // Add review document to Firestore
      await addDoc(collection(db, 'Review'), reviewData);

      console.log("Review added successfully:", reviewData);
      showAlert("Review added successfully!");
      setReviewAdded(true);
      onClose(); // Close the modal after adding the review
    } catch (error) {
      console.error("Error adding review:", error);
      showAlert('Failed to add review. Please try again.');
    }
  };

  const showAlert = (message) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('Message', message);
    }
  };

  if (!visible) return null;

  return (
    <ScrollView style={styles.modalContainer}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Text style={styles.modalHeading}>Add Review</Text>
        <Text style={styles.modalText}>Salon: {booking.businessName}</Text>
        <Text style={styles.modalText}>Service: {booking.service.ServiceName}</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your review"
          multiline
          numberOfLines={4}
          value={reviewText}
          onChangeText={(text) => setReviewText(text)}
        />
        <View style={styles.starRatingContainer}>
          <StarRating rating={rating} onStarPress={setRating} />
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddReview}>
          <Text style={styles.addButtonText}>Add Review</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: Colors.WHITE,
    padding: 20,
    borderRadius: 10,
    elevation: 5,
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalHeading: {
    fontFamily: 'Verdana',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.PRIMARY,
    textAlign: 'center',
  },
  modalText: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.GRAY,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    fontFamily: 'Verdana',
    fontSize: 16,
    marginTop: 10,
  },
  starRatingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: Colors.PRIMARY,
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: Colors.WHITE,
    fontFamily: 'Verdana',
    fontSize: 14,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: Colors.SECONDARY,
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: {
    color: Colors.WHITE,
    fontFamily: 'Verdana',
    fontSize: 14,
    fontWeight: 'bold',
  },
  starContainer: {
    paddingHorizontal: 5,
  },
});

