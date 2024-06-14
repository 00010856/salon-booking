import { View, Text, FlatList, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../Utils/Colors';
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import CategoryItem from './CategoryItem';
import Heading from '../../Components/Heading';
import { useNavigation } from '@react-navigation/native';

export default function Category() {
  const [categoryList, setCategoryList] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchCategories = async () => {
      setCategoryList([]);
      const q = query(collection(db, 'Category'));
      const querySnapshot = await getDocs(q);
      const categories = querySnapshot.docs.map(doc => doc.data());

      // Sort categories by id
      categories.sort((a, b) => a.id - b.id);

      setCategoryList(categories);
    };

    fetchCategories();
  }, []);

  return (
    <View>
      <View>
        <Heading
          text="Category"
          isVewAll={true}
          onPressViewAll={() => navigation.navigate('category-list')}
        />
      </View>

      <FlatList
        data={categoryList}
        horizontal
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <CategoryItem
            category={item}
            onCategoryPress={() => navigation.push('business-list', { category: item.name })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flatList: {
    marginLeft: 20,
  },
});
