import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import { collection, getDocs, query, where } from 'firebase/firestore'; 
import { db } from '../../Configs/FirebaseConfig'; 
import PageHeading from '../../Components/PageHeading';
import BusinessListCard from '../BusinessListByCategoryScreen/BusinessListCard';
import { client } from '../../Utils/KindConfig';

const FavoriteScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [favoriteBusinesses, setFavoriteBusinesses] = useState([]);
  const [error, setError] = useState(null);
  const [userDetail, setUserDetail] = useState(null);

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
      headerTitle: 'Favorite Businesses'
    });
    getUserDetails(); // Fetch user details when component mounts
  }, []);

  useEffect(() => {
    // Execute only if userDetail changes
    if (userDetail) {
      getFavoriteBusinesses();
    }
  }, [userDetail]); // Add userDetail to dependency array

  const getUserDetails = async () => {
    try {
      const user = await client.getUserDetails();
      setUserDetail(user);
    } catch (error) {
      console.error('Error fetching user details:', error);
      setError('Error fetching user details. Please try again later.');
    }
  };

  const getFavoriteBusinesses = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, 'Favorite'), where('userEmail', '==', userDetail?.email));
      const querySnapshot = await getDocs(q);
      const favoriteBusinessList = querySnapshot.docs.map(doc => doc.data());
      setFavoriteBusinesses(favoriteBusinessList);
    } catch (error) {
      console.error('Error fetching favorite businesses:', error);
      setError('Error fetching favorite businesses. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const reloadFavoriteBusinesses = () => {
    setLoading(true);
    getFavoriteBusinesses();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <PageHeading title="My Favorite Salon" />
        <TouchableOpacity onPress={reloadFavoriteBusinesses}>
          {loading ? (
            <ActivityIndicator size="small" color={Colors.WHITE} />
          ) : (
            <Ionicons name="refresh-outline" size={30} color={Colors.WHITE} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.PRIMARY} style={{ marginTop: '60%' }} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : favoriteBusinesses.length > 0 ? (
          <FlatList
            data={favoriteBusinesses}
            keyExtractor={(item, index) => index.toString()} 
            renderItem={({ item }) => (
              <BusinessListCard
                business={{
                  id: item.businessId,
                  name: item.businessName,
                  address: item.businessAddress,
                  imageUrl: item.businessImageUrl,
                }}
              />
            )}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <Text style={styles.noBusinessText}>No Favorite Businesses Found</Text>
        )}
      </View>
    </View>
  );
};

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
});

export default FavoriteScreen;
