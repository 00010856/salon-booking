import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../../Utils/Colors'
import { collection, getDocs, query } from 'firebase/firestore'
import { db } from '../../Configs/FirebaseConfig'
import CategoryItem from './CategoryItem'
import Heading from '../../Components/Heading'
import { useNavigation } from '@react-navigation/native'
import categoryList from '../../Data/CategoryList'


export default function Category() {
  
   { /* const [categoryList, setCategoryList] = useState([]);

    useEffect(() => {
        GetCategoryList()
    },[]) 

    const GetCategoryList = async() => {
        setCategoryList([])
        const q = query(collection(db, 'Category'));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            console.log(doc.data());
            setCategoryList(prev=>[...prev, doc.data()])
        })
    }
   
  */}

    const navigation = useNavigation();

  

    return (
    <View>
     <View>
      <Heading text={'Category'} 
               isVewAll={true} 
               onPressViewAll={() => navigation.navigate('CategoryList')}/>
     </View>

     <FlatList
        data = {categoryList}
        horizontal = {true}
        style = {{marginLeft: 20}}
        showsHorizontalScrollIndicator = {false}
        renderItem={({item, index}) => (
            <CategoryItem category = {item} key = {index}
            onCategoryPress={(category)=>navigation.push('business-list', {category:item.name})}/>
        )}
     />
    </View>
  )
}