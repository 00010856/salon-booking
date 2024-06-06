import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator } from 'react-native';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from './../../Configs/FirebaseConfig';

export default function Slider() {
  const [sliderList, setSliderList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoadState, setImageLoadState] = useState({}); // State to track image loading status

  useEffect(() => {
    GetSliderList();
  }, []);

  const GetSliderList = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, 'Slider'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSliderList(data);
      // Initialize image loading state
      const initialImageLoadState = data.reduce((acc, curr) => {
        acc[curr.id] = false;
        return acc;
      }, {});
      setImageLoadState(initialImageLoadState);
    } catch (error) {
      console.error("Error fetching slider data:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  const handleImageLoad = (id) => {
    console.log(`Image loaded: ${id}`);
    setImageLoadState(prevState => ({
      ...prevState,
      [id]: true
    }));
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>Slider</Text>
      <Text style={{
        fontFamily: 'Verdana', fontWeight: 'bold', padding: 20
      }}>
        #Specials offer
      </Text>

      <FlatList
        data={sliderList}
        horizontal={true}
        style={{ padding: 20 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View>
            <Image
              source={{ uri: item.imageUrl }}
              style={{
                width: 300,
                height: 160,
                borderRadius: 15,
                marginRight: 20
              }}
              onLoad={() => handleImageLoad(item.id)} // Call handleImageLoad when image is loaded
            />
            {!imageLoadState[item.id] && (
              <ActivityIndicator
                size="small"
                color="#0000ff"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  marginLeft: -10,
                  marginTop: -10
                }}
              />
            )}
          </View>
        )}
      />
    </View>
  );
}
