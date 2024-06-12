import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import Colors from '../../Utils/Colors';

export default function CategoryItem({ category, onCategoryPress }) {
  return (
    <TouchableOpacity onPress={() => onCategoryPress(category)}>
      <View style={styles.container}>
        <Image source={{uri:category?.icon}} style={styles.icon} />
      </View>
      <View style={styles.categoryNameContainer}>
        <Text style={styles.categoryName}>{category.name}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: Colors.ICON,
    borderRadius: 99,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
  },
  categoryNameContainer: {
    marginTop: 10,
    maxWidth: 70,
  },
  categoryName: {
    fontSize: 10,
    fontFamily: 'Verdana',
    textAlign: 'center',
  },
});
