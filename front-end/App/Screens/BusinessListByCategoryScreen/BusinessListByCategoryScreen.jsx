import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import BusinessListCard from './BusinessListCard'; 
import { collection, getDocs, query, where } from 'firebase/firestore'; 
import { db } from '../../Configs/FirebaseConfig'; 
import PageHeading from '../../Components/PageHeading';
import SortModal from './SortModal'; 

export default function BusinessListByCategoryScreen() {
  const { params: { category } } = useRoute();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [businessList, setBusinessList] = useState([]);
  const [sortedBusinessList, setSortedBusinessList] = useState([]);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('name'); // Default sort by name
  const [sortDirection, setSortDirection] = useState('asc'); // Default ascending order
  const [showSortOptions, setShowSortOptions] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false); 

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
      headerTitle: category
    });
    getBusinessList();
  }, []);

  useEffect(() => {
    // Sorting businessList when sortBy or sortDirection changes
    if (businessList.length > 0) {
      const sortedList = sortBusinesses(businessList, sortBy, sortDirection);
      setSortedBusinessList(sortedList);
    }
  }, [businessList, sortBy, sortDirection]);

  const getBusinessList = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, 'BusinessList'), where('category', 'array-contains-any', [category]));
      const querySnapshot = await getDocs(q);
      const businesses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
      // Fetch ratings for each business
      await Promise.all(
        businesses.map(async (business) => {
          const reviewQuery = query(collection(db, 'Review'), where('businessId', '==', business.id));
          const reviewSnapshot = await getDocs(reviewQuery);
  
          let totalRating = 0;
          reviewSnapshot.forEach(reviewDoc => {
            const reviewData = reviewDoc.data();
            totalRating += reviewData.rating;
          });
          const avgRating = reviewSnapshot.size > 0 ? totalRating / reviewSnapshot.size : 0;
  
          // Update the business with the average rating and number of ratings
          business.averageRating = avgRating;
          business.numberOfRatings = reviewSnapshot.size;
        })
      );
  
      // After fetching all ratings, set the business list
      setBusinessList(businesses);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching businesses:', error);
      setError('Error fetching businesses. Please try again later.');
      setLoading(false);
    }
  };
  

  const reloadBusinessList = () => {
    setLoading(true);
    getBusinessList();
  };

  const sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Rating', value: 'rating' }
  ];

  const sortBusinesses = (list, sortBy, sortDirection) => {
    const sortedList = [...list];

    sortedList.sort((a, b) => {
      if (sortBy === 'name') {
        const nameA = a.name.toUpperCase();
        const nameB = b.name.toUpperCase();
        return sortDirection === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
      } else if (sortBy === 'rating') {
        const ratingA = a.averageRating !== undefined ? a.averageRating : -Infinity;
        const ratingB = b.averageRating !== undefined ? b.averageRating : -Infinity;
        return sortDirection === 'asc' ? ratingA - ratingB : ratingB - ratingA;
      }
      return 0;
    });

    return sortedList;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <PageHeading title={category} />
        {/* Refresh button */}
        <TouchableOpacity onPress={reloadBusinessList}>
          {loading ? (
            <ActivityIndicator size="small" color={Colors.WHITE} />
          ) : (
            <Ionicons name="refresh-outline" size={30} color={Colors.WHITE} />
          )}
        </TouchableOpacity>
      </View>

      {/* Sorting dropdown for "Sort by:" */}
      <View style={styles.sortByContainer}>
        <TouchableOpacity
          style={{ flexDirection: 'row', alignItems: 'center' }}
          onPress={() => setShowSortModal(true)} // Toggle SortModal visibility
        >
          <Text style={styles.sortByText}>Sort by: {sortBy === 'name' ? 'Name' : 'Rating'}</Text>
          <Ionicons
            name={showSortOptions ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={Colors.GRAY}
            style={{ marginLeft: 5 }}
          />
        </TouchableOpacity>
        {/* Sort direction toggle */}
        <TouchableOpacity onPress={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}>
          <Ionicons name={sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'} size={24} color={Colors.GRAY} />
        </TouchableOpacity>
      </View>

      {/* Main content */}
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.PRIMARY}
            style={{ marginTop: '60%' }}
          />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : sortedBusinessList.length > 0 ? (
          <FlatList
            data={sortedBusinessList}
            keyExtractor={(item, index) => item.id || index.toString()}
            renderItem={({ item }) => (
              <BusinessListCard business={item} />
            )}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <Text style={styles.noBusinessText}>No Businesses Found</Text>
        )}
      </View>

      {/* Sort Modal */}
      <SortModal
        visible={showSortModal}
        onClose={() => setShowSortModal(false)}
        onSelect={(value) => {
          setSortBy(value);
          setShowSortModal(false);
        }}
      />
    </View>
  );
}

const styles = {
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
  sortByContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 10
  },
  sortByText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.GRAY,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  noBusinessText: {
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
};
