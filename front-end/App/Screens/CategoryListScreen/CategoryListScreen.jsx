import { View, FlatList, TouchableOpacity, Text } from 'react-native';
import React from 'react';
import Colors from '../../Utils/Colors';
import CategoryItem from './../HomeScreen/CategoryItem';
import { useNavigation } from '@react-navigation/native';
import categoryList from './../../Data/CategoryList';
import { Ionicons } from '@expo/vector-icons';


export default function CategoryListScreen() {
  const navigation = useNavigation();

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
        <View style={{ marginTop: 20, paddingHorizontal: 10, alignItems: 'center' }}>
            <FlatList
                data={categoryList}
                numColumns={3}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
            <View style={{ padding: 10 }}>
            <CategoryItem
                category={item}
                key={index}
                onCategoryPress={(category) => navigation.push('business-list', { category: item.name })}
            />
            </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        />
        </View>
    </View>

  );
}

const styles = {
    headerContainer: {
      backgroundColor: Colors.PRIMARY,
      marginHorizontal: -20,
      padding: 5,
      marginBottom: 5
    },
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 48,
        backgroundColor: Colors.BACKGROUND,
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
}
