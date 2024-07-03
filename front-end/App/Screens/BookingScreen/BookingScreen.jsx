import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Image, StyleSheet, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import { client } from '../../Utils/KindConfig';
import Colors from '../../Utils/Colors';
import PageHeading from '../../Components/PageHeading';
import ReviewModal from './ReviewModal';

export default function BookingScreen() {
  const navigation = useNavigation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userDetail, setUserDetail] = useState(null);
  const [error, setError] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    getUserDetails();
  }, []);

  useEffect(() => {
    if (userDetail) {
      getUserBookings();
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

  const getUserBookings = async () => {
    if (!userDetail?.email) {
        setLoading(false);
        return;
    }

    setLoading(true);
    setError(null);

    try {
        const bookingsQuery = query(
            collection(db, 'Booking'),
            where('userEmail', '==', userDetail.email)
        );
        const querySnapshot = await getDocs(bookingsQuery);
        const userBookings = await Promise.all(querySnapshot.docs.map(async doc => {
            const bookingData = doc.data();
            const businessRef = bookingData.businessList;

            // Fetch business details using the reference
            const businessSnapshot = await getDoc(businessRef);
            const businessData = businessSnapshot.data();

            // Check if a review has been added for this booking
            const reviewQuery = query(
                collection(db, 'Review'),
                where('userEmail', '==', userDetail.email),
                where('bookingId', '==', doc.id)
            );
            const reviewSnapshot = await getDocs(reviewQuery);
            const reviewAdded = !reviewSnapshot.empty;

            return {
                id: doc.id,
                ...bookingData,
                businessName: businessData.name,
                businessImage: businessData.imageUrl,
                businessId: doc.id,
                bookingStatus: determineBookingStatus(bookingData.date, bookingData.time),
                reviewAdded, // Add reviewAdded flag to the booking object
            };
        }));

        // Sort bookings by date
        userBookings.sort((a, b) => new Date(a.date) - new Date(b.date));

        setBookings(userBookings);
    } catch (error) {
        console.error('Error fetching user bookings:', error);
        setError('Error fetching bookings. Please try again later.');
    } finally {
        setLoading(false);
    }
};
  

  const reloadBookings = () => {
    setLoading(true);
    getUserBookings();
  };

  const determineBookingStatus = (bookingDate, bookingTime) => {
    try {
      // Convert booking date and time into a JavaScript Date object
      const bookingDateTime = new Date(bookingDate);
      const [hours, minutes] = bookingTime.split(':');
      bookingDateTime.setHours(parseInt(hours));
      bookingDateTime.setMinutes(parseInt(minutes));

      // Get current date and time
      const currentDateTime = new Date();

      // Determine booking status
      let bookingStatus = 'Booked';
      if (currentDateTime > bookingDateTime) {
        bookingStatus = 'Completed';
      }

      return bookingStatus;
    } catch (error) {
      console.error('Error parsing date or time:', error);
      return 'Unknown'; // Handle parsing errors gracefully
    }
  };

  const handleOpenReviewModal = (booking) => {
    setSelectedBooking(booking);
    setShowReviewModal(true);
  };

  const handleReviewModalClose = () => {
    setShowReviewModal(false);
    reloadBookings(); // Reload bookings after closing review modal
  };

  const renderBookingItem = ({ item }) => {
    const bookingStatus = determineBookingStatus(item.date, item.time);
  
    // Determine status colors based on bookingStatus
    let statusBackgroundColor = Colors.SECONDARY;
    let statusColor = Colors.PRIMARY;
  
    if (bookingStatus === 'Completed') {
      statusBackgroundColor = Colors.LIGHTGREEN;
      statusColor = Colors.GREEN;
    }
  
    return (
      <View style={styles.bookingCard}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: item.businessImage }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.bookingInfo}>
          <Text style={styles.businessName}>{item.businessName}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <Feather name="calendar" size={20} color={Colors.PRIMARY} />
            <View>
              <Text style={styles.bookingText}>{item.date}</Text>
              <Text style={styles.bookingText}>at {item.time}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <Feather name="bookmark" size={20} color={Colors.PRIMARY} />
            <Text style={styles.bookingText}>{item.service.ServiceName}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <Feather name="tag" size={20} color={Colors.PRIMARY} />
            <Text style={styles.bookingText}>{item.service.Price}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
            <Text
              style={[
                styles.bookingStatus,
                {
                  backgroundColor: statusBackgroundColor,
                  color: statusColor,
                  borderRadius: 5,
                  overflow: 'hidden',
                  paddingHorizontal: 5,
                },
              ]}
            >
              {bookingStatus}
            </Text>
            {!item.reviewAdded && bookingStatus === 'Completed' && (
              <TouchableOpacity style={styles.reviewButton} onPress={() => handleOpenReviewModal(item)}>
                <Text style={styles.reviewButtonText}>Review</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };
  
  

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <PageHeading title="My Bookings" />
        <TouchableOpacity onPress={reloadBookings}>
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
        ) : bookings.length > 0 ? (
          <FlatList
            data={bookings}
            keyExtractor={(item, index) => item.id || index.toString()}
            renderItem={renderBookingItem}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <Text style={styles.noBookingsText}>No Bookings Found</Text>
        )}
      </View>
      <ReviewModal
        visible={showReviewModal}
        onClose={handleReviewModalClose}
        booking={selectedBooking}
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
  listContainer: {
    paddingBottom: 20,
  },
  bookingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    margin: 10,
    backgroundColor: Colors.WHITE,
  },
  imageContainer: {
    marginRight: 10,
    width: 120,
    height: 120,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  bookingInfo: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  businessName: {
    fontFamily: 'Verdana',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 5,
  },
  bookingText: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginLeft: 5,
  },
  bookingStatus: {
    padding: 5,
    alignSelf: 'flex-start',
    fontFamily: 'Verdana',
    fontSize: 16,
    marginTop: 5,
  },
  noBookingsText: {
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
  reviewButton: {
    paddingHorizontal: 10, 
    paddingVertical: 7,   
    borderRadius: 20,      
    backgroundColor: Colors.PRIMARY,
    marginTop: 5,
  },
  reviewButtonText: {
    color: Colors.WHITE,
    fontFamily: 'Verdana',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: 'bold'
  },
});