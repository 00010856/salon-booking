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
  const [error, setError] = useState(null);

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
      headerTitle: category
    });
    getBusinessList();
  }, []);

  const getBusinessList = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, 'BusinessList'), where('category', 'array-contains-any', [category]));
      const querySnapshot = await getDocs(q);
      const businesses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBusinessList(businesses);
    } catch (error) {
      console.error('Error fetching businesses:', error);
      setError('Error fetching businesses. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const reloadBusinessList = () => {
    setLoading(true);
    getBusinessList();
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
        <TouchableOpacity onPress={reloadBusinessList}>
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
        ) : businessList.length > 0 ? (
          <FlatList
            data={businessList}
            keyExtractor={(item, index) => item.id || index.toString()}
            renderItem={({ item }) => (
              <BusinessListCard 
                business={item} 
              />
            )}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <Text style={styles.noBusinessText}>No Businesses Found</Text>
        )}
      </View>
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
