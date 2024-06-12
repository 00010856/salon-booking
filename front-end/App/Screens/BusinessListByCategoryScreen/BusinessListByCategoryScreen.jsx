import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import BusinessListCard from './BusinessListCard'; 
import { collection, getDocs, query, where } from 'firebase/firestore'; 
import { db } from '../../Configs/FirebaseConfig'; 

export default function BusinessListByCategoryScreen() {
  const { params: { category } } = useRoute();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [businessList, setBusinessList] = useState([]);

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
      headerTitle: category
    });
    getBusinessList();
  }, []);

  const getBusinessList = async() => {
    setLoading(true);
    try {
      const q = query(collection(db, 'BusinessList'), where('category', 'array-contains-any', [category]));
      const querySnapshot = await getDocs(q);
      const businesses = querySnapshot.docs.map(doc => doc.data());
      setBusinessList(businesses);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-outline" size={30} color="white" />
          <Text style={styles.categoryText}>{category}</Text>
        </TouchableOpacity>
      </View>
    
      {loading ? (
        <ActivityIndicator
          size="large"
          color={Colors.PRIMARY}
          style={{ marginTop: '60%' }}
        />
      ) : businessList.length > 0 ? (
        <FlatList
          data={businessList}
          keyExtractor={(item) => item.name}
          renderItem={({ item, index }) => (
            <BusinessListCard 
              business={item} 
              key={index} 
            />
          )}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <Text style={styles.noBusinessText}>No Businesses Found</Text>
      )}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 48,
    backgroundColor: Colors.BACKGROUND,
  },
  headerContainer: {
    backgroundColor: Colors.PRIMARY,
    marginHorizontal: -20,
    padding: 5,
    marginBottom: 5,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  categoryText: {
    fontSize: 18,
    fontFamily: 'Verdana',
    fontWeight: 'bold',
    color: Colors.WHITE,
    marginLeft: 10,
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
};
