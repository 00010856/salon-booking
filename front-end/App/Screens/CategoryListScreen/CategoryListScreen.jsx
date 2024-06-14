import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import CategoryItem from './../HomeScreen/CategoryItem';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';

export default function CategoryListScreen() {
  const navigation = useNavigation();
  const [categoryList, setCategoryList] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const q = query(collection(db, 'Category'), orderBy('id')); 
        const querySnapshot = await getDocs(q);
        const categories = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));

        setCategoryList(categories);
        setLoading(false); 
      } catch (error) {
        console.error('Error fetching categories: ', error);
        setLoading(false); 
      }
    };

    fetchCategories();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-outline" size={30} color="white" />
          <Text style={styles.categoryText}>All Categories</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.PRIMARY} style={{ marginTop: 100 }} />
        ) : (
          <FlatList
            data={categoryList}
            numColumns={3}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.categoryItemContainer}>
                <CategoryItem
                  category={item}
                  onCategoryPress={() => navigation.push('business-list', { category: item.name })}
                />
              </View>
            )}
            contentContainerStyle={styles.flatListContent}
          />
        )}
      </View>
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
    marginTop: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  categoryItemContainer: {
    padding: 10,
  },
  flatListContent: {
    paddingBottom: 20,
  },
});
