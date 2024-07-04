import React, { useContext } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { AuthContext } from '../../../App';
import Header from '../../Components/Header';
import Slider from './Slider';
import Category from './Category';
import PopularBusiness from './PopularBusiness';

export default function HomeScreen() {
  const { auth, setAuth } = useContext(AuthContext);

  const data = [
    { key: 'header', component: <Header /> },
    { key: 'slider', component: <Slider /> },
    { key: 'category', component: <Category /> },
    { key: 'popularBusiness', component: <PopularBusiness /> },
  ];

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <View>{item.component}</View>}
      keyExtractor={(item) => item.key}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false} 
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingVertical: 20,
    padding: 20,
  },
});