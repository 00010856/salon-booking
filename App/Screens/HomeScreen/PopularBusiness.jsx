import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Heading from '../../Components/Heading'
import { collection, doc, getDocs, query, limit } from 'firebase/firestore'
import { db } from '../../Configs/FirebaseConfig'
import PopularBusinessCard from './PopularBusinessCard'

import ozbechka from './../../../assets/images/ozbechka.jpg'
import inhype from './../../../assets/images/inhype.jpg'
import forme from './../../../assets/images/forme.jpg'
import prive7 from './../../../assets/images/prive7.jpg'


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


    const businessList = [
        {
          about: 'Prive7 is a unique beauty space that combines high-quality service and the art of creating truly elegant and stylish looks, taking into account the latest trends and individual characteristics of each client. Our team of professionals in the field of makeup, hairdressing, cosmetology and nail service are the best experts in their field, daily confirming their skills not only with the consistent high quality of their work, but also with an impressive list of regular clients.',
          address: 'Tashkent, st. Ukchi, 3A',
          category: ['Hair', 'Make Up'],
          contact: '+998 50 051 07 07',
          image: prive7,
          name: 'Prive7',
          website: 'https://prive7.com/salons/prive7-beauty-express-tashkent/' 
        },
        {
            about: 'For Me is a beauty and health space with the most extensive skincare menu, exclusive programs and technologies',
            address: 'Tashkent, st. Mahatma Gandhi 14',
            category: ['Hair', 'Nail', 'Make Up', 'Brow and Lashes', 'Aesthetic Medicine', 'Massage', 'Skin Care', 'Hair Removal', 'Barber'],
            contact: '+998 99-028-45-05',
            image: forme,
            name: 'For Me',
            website: 'https://formespace.com/' 
          },
          {
            about: 'INHYPE beauty zone— территория красоты!',
            address: 'Mirabad Street, Mirabad Avenue section D1',
            category: ['Hair', 'Nail', 'Brow and Lashes', 'Massage', 'Skin Care'],
            contact: '+998 50 051 07 07',
            image: inhype,
            name: 'INHYPE',
            website: 'https://taplink.cc/inhype.uz' 
          },
          {
            about: 'Beauty space by@anastasia.shirokovaa',
            address: 'Tashkent, Abdulla Kadiri street, 7',
            category: ['Hair', 'Make Up', 'Brow and Lashes'],
            contact: '+998 90 167 85 27',
            image: ozbechka,
            name: 'O’ZBECHKA',
            website: 'https://www.instagram.com/ozbechka.uzb/' 
          }
    ]
  
  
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