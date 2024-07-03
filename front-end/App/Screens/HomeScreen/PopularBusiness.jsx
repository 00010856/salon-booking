import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import Heading from '../../Components/Heading';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import PopularBusinessCard from './PopularBusinessCard';
import Colors from '../../Utils/Colors';


export default function PopularBusiness() {
  const [businessList, setBusinessList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBusinessList();
  }, []);

  const getBusinessList = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'BusinessList'), limit(10));
      const querySnapshot = await getDocs(q);

      const businesses = [];
      querySnapshot.forEach(doc => {
        businesses.push({ id: doc.id, ...doc.data() });
      });

      setBusinessList(businesses);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Heading text={'Popular Salons'} isVewAll={true} />
      </View>

      {loading ? (
        <ActivityIndicator size="large"  color={Colors.PRIMARY}
        style={styles.activityIndicator} />
      ) : (
        <FlatList
          data={businessList}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => item.id}
          renderItem={({ item }) => (
            <PopularBusinessCard key={item.id} business={item} />
          )}
          contentContainerStyle={styles.flatListContainer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  activityIndicator: {
    marginTop: 50,
  },
  flatListContainer: {
    paddingBottom: 20,
  },
});
