import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator } from 'react-native';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from './../../Configs/FirebaseConfig';
import Heading from '../../Components/Heading';
import Colors from '../../Utils/Colors';


export default function Slider() {
  const [sliderList, setSliderList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    GetSliderList();
  }, []);

  const GetSliderList = async () => {
    setSliderList([]); //set slider list empty initially
    setLoading(true);
    const q = query(collection(db, 'Slider'));
    const querySnapshot = await getDocs(q);

    const fetchedData = [];
    querySnapshot.forEach((doc) => {
      fetchedData.push(doc.data());
    });

    setSliderList(fetchedData);
    setLoading(false);
    console.log("Slider List:", fetchedData); // Log fetched data to console
  };

  return (
    <View>
      <Heading text={'#Special offers'} />
      {loading ? (
        <ActivityIndicator      size="large"
        color={Colors.PRIMARY}/>
      ) : (
        <FlatList
          data={sliderList}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <Image
              source={{ uri: item.imageUrl }}
              style={{ width: 350, height: 130, borderRadius: 15, marginRight: 20 }}
            />
          )}  
        />
      )}
    </View>
  );
}
