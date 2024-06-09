import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Heading from '../../Components/Heading'
import { collection, doc, getDocs, query, limit } from 'firebase/firestore'
import { db } from '../../Configs/FirebaseConfig'
import PopularBusinessCard from './PopularBusinessCard'
import { businessList } from '../../Data/BusinessList'



export default function PopularBusiness() {
  
    {/* const [businessList, setBusinessList] = useState([]);
    
    useEffect(() => {
        GetBusinessList();
    },[])
    
    const GetBusinessList = async() => {
        setBusinessList([]);
        const q = query(collection(db, 'BusinessList'),  limit(10))
        const querySnapshot = await getDocs(q)

        querySnapshot.forEach((doc) => {
            console.log(doc.data())
            setBusinessList(prev=>[...prev, doc.data()])
        })
    } 
    */}


    return (
    <View>
        <View>
        <Heading text={'Popular Salons'} isVewAll={true} />
        </View>

        <FlatList
            data={businessList}
            horizontal = {true}
            showsHorizontalScrollIndicator = {false}
            renderItem={({item, index}) => (
                <PopularBusinessCard
                key = {index}
                business = {item}
                />
            )}
        />
    </View>
  )
}

