import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';
import { businessList } from './../HomeScreen/PopularBusiness';
import BusinessListCard from './BusinessListCard'; 

export default function BusinessListByCategoryScreen() {
  const { params: { category } } = useRoute();
  const navigation = useNavigation();

  useEffect(() => {
    console.log("Category", category);
  }, [category]);

  const getBusinessByCategory = (category) => {
    return businessList.filter(business => business.category.includes(category));
  };

  const filteredBusinessList = getBusinessByCategory(category);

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
    
      {businessList?.length>0? <FlatList
        data={filteredBusinessList}
        keyExtractor={(item) => item.name}
        renderItem={({ item, index }) => (
          <BusinessListCard 
            business={item} 
            key={index} 
          />
        )}
        contentContainerStyle={styles.listContainer}
      />:
      <Text style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.GRAY
      }}>No Business Found</Text>}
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
    marginBottom: 5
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
};
