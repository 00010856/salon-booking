import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform, ToastAndroid, ScrollView, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';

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

export default function EditReviewModal({ visible, onClose, review }) {
  const [reviewText, setReviewText] = useState(review?.reviewText || '');
  const [rating, setRating] = useState(review?.rating || 0); // Initially no rating

  useEffect(() => {
    if (visible && review) {
      setReviewText(review.reviewText || '');
      setRating(review.rating || 0);
    }
  }, [visible, review]);

  const handleUpdateReview = async () => {
    if (!reviewText || !rating || !review) {
      console.error("Invalid review data:", { reviewText, rating, review });
      return;
    }
  
    try {
      const reviewRef = doc(db, 'Review', review.id);
      await updateDoc(reviewRef, {
        reviewText,
        rating,
        updatedAt: new Date(),
      });
  
      console.log("Review updated successfully:", review.id);
      showAlert("Review updated successfully!");
      onClose(); // Close the modal after updating the review
    } catch (error) {
      console.error("Error updating review:", error);
      showAlert('Failed to update review. Please try again.');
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
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardAvoidingContainer}>
        <Text style={styles.modalHeading}>Edit Review</Text>
        <Text style={styles.modalText}>Salon: {review.businessName}</Text>
        <Text style={styles.modalText}>Service: {review.serviceName}</Text>
        <TextInput
          style={styles.input}
          placeholder="Update your review"
          multiline
          numberOfLines={4}
          value={reviewText}
          onChangeText={(text) => setReviewText(text)}
        />
        <View style={styles.starRatingContainer}>
          <StarRating rating={rating} onStarPress={setRating} />
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleUpdateReview}>
          <Text style={styles.addButtonText}>Update Review</Text>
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
  keyboardAvoidingContainer: {
    flex: 1,
    justifyContent: 'center',
  },
});
