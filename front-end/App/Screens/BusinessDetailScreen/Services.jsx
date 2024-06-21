import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, Dimensions, Modal } from 'react-native';
import Colors from '../../Utils/Colors';
import { useLocalSearchParams } from 'expo-router';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import BookingModal from './BookingModal';

const screenWidth = Dimensions.get('window').width;

export default function Services({ business }) {
  const { businessid } = useLocalSearchParams();
  const [loading, setLoading] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const getBusinessDetailById = async () => {
      if (!businessid) return; 
      setLoading(true);
      console.log("Fetching business details for businessid:", businessid); 

      const docRef = doc(db, 'BusinessList', businessid);
      try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          console.log("Document data:", docSnap.data()); 
        } else {
          console.log("No such document");
        }
      } catch (error) {
        console.error("Error fetching business details:", error); 
      } finally {
        setLoading(false);
      }
    };

    getBusinessDetailById();
  }, [businessid]);

  useEffect(() => {
    if (business) {
      const initialExpandedState = business.Service.reduce((acc, service) => {
        if (!acc[service.Category]) {
          acc[service.Category] = true; // Set to true to expand by default
        }
        return acc;
      }, {});
      setExpandedCategories(initialExpandedState);
    }
  }, [business]);

  const handleToggleCategory = (category) => {
    setExpandedCategories(prevState => ({
      ...prevState,
      [category]: !prevState[category]
    }));
  };

  const handleOpenModal = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size={'large'} color={Colors.PRIMARY} />
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>No such business found</Text>
      </View>
    );
  }

  // Group services by Category
  const servicesByCategory = business.Service.reduce((acc, service) => {
    if (!acc[service.Category]) {
      acc[service.Category] = [];
    }
    acc[service.Category].push(service);
    return acc;
  }, {});

  // Convert to an array of objects [{ category: 'Category1', services: [{...}, {...}] }, ...]
  const categories = Object.keys(servicesByCategory).map(category => ({
    category,
    services: servicesByCategory[category],
  }));

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={styles.flatListContent}
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.categoryContainer}>
            <TouchableOpacity onPress={() => handleToggleCategory(item.category)}>
              <Text style={styles.categoryHeading}>{item.category}</Text>
            </TouchableOpacity>
            {expandedCategories[item.category] && item.services.map(service => (
              <View key={service.ServiceName} style={styles.serviceItem}>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.ServiceName}</Text>
                  <Text style={styles.price}>{service.Price} uzs</Text>
                </View>
                <TouchableOpacity style={styles.button} onPress={() => handleOpenModal(service)}>
                  <Text style={styles.buttonText}>Book</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      />
      {/* Booking Screen Modal */}
      <Modal animationType='slide' visible={showModal} onRequestClose={() => setShowModal(false)}>
        <BookingModal hideModal={() => setShowModal(false)} service={selectedService} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.WHITE,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flatListContent: {
    flexGrow: 1,
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryHeading: {
    fontFamily: 'Verdana',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: Colors.PRIMARY,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: Colors.LIGHT_GRAY,
    borderRadius: 8,
    marginBottom: 10,
    gap: 15,
    width: screenWidth - 40,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontFamily: 'Verdana',
    fontSize: 16,
    marginBottom: 5,
  },
  price: {
    fontFamily: 'Verdana',
    fontSize: 14,
    color: Colors.GRAY,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 20,
  },
  buttonText: {
    fontFamily: 'Verdana',
    fontSize: 16,
    color: Colors.WHITE,
    fontWeight: 'bold',
  },
});
