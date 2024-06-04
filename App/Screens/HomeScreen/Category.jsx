import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../../Utils/Colors'
import { collection, getDocs, query } from 'firebase/firestore'
import { db } from '../../Configs/FirebaseConfig'
import CategoryItem from './CategoryItem'

import CategoryIcon1 from './../../../assets/images/hair icon color.png'
import CategoryIcon2 from './../../../assets/images/nail2 icon color.png'
import CategoryIcon3 from './../../../assets/images/makeup2 icon color.png'
import CategoryIcon4 from './../../../assets/images/lash icon color.png'
import CategoryIcon5 from './../../../assets/images/filler icon color.png'
import CategoryIcon6 from './../../../assets/images/massage icon color.png'
import CategoryIcon7 from './../../../assets/images/facial icon color.png'
import CategoryIcon8 from './../../../assets/images/laser icon color.png'
import CategoryIcon9 from './../../../assets/images/barber icon color.png'
import Heading from '../../Components/Heading'


export default function Category() {
  
    {/* const [categoryList, setCategoryList] = useState([]);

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

    const categoryList = [
        {
          id: 1,
          name: 'Hair',
          icon: CategoryIcon1
        },
        {
          id: 2,
          name: 'Nail',
          icon: CategoryIcon2
        },
        {
          id: 3,
          name: 'Make \nUp',
          icon: CategoryIcon3
        },
        {
          id: 4,
          name: 'Brow \n and Lashes',
          icon: CategoryIcon4
        },
        {
          id: 5,
          name: 'Aesthetic \nMedicine',
          icon: CategoryIcon5
        },
        {
            id: 6,
            name: 'Massage',
            icon: CategoryIcon6
        },
        {
            id: 7,
            name: 'Skin \n Care',
            icon: CategoryIcon7
        },
        {
            id: 8,
            name: 'Hair \n Removal',
            icon: CategoryIcon8
        },
        {
            id: 9,
            name: 'Barber',
            icon: CategoryIcon9
        }
          
      ]

    return (
    <View>
     <View>
      <Heading text={'Category'} isVewAll={true} />
     </View>

     <FlatList
        data = {categoryList}
        horizontal = {true}
        style = {{marginLeft: 20}}
        showsHorizontalScrollIndicator = {false}
        renderItem={({item, index}) => (
            <CategoryItem category = {item} key = {index}/>
        )}
     />
    </View>
  )
}