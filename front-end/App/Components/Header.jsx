import { View, Text, Image, TextInput, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { client } from '../Utils/KindConfig'
import Colors from '../Utils/Colors';
import { FontAwesome } from '@expo/vector-icons'
import { useNavigation, useRoute } from '@react-navigation/native';


export default function Header() {

    const [userDetail,setUserDetail] =useState();
    
    useEffect(() => {
        getUserDetails();
    }, [])

    const getUserDetails = async () => {
        const user = await client.getUserDetails();
        setUserDetail(user)
    }

    const navigation = useNavigation();
  
    return (
    <>
    <View style={styles.container}> 
        {/* Profile Section */}
        <View style={styles.profileMainContainer}>
        <View style={styles.profileContainer}>
            <Image source={{uri:userDetail?.picture}}
            style={styles.userImage}/>
            <View>
                <Text style={{fontSize: 18, fontFamily: 'Verdana', color: Colors.WHITE}}>Welcome,</Text>
                <Text style={{fontSize: 20, fontFamily: 'Verdana', fontWeight: 'bold', color: Colors.WHITE}}>{userDetail?.given_name}</Text>
            </View>
        </View>
        <TouchableOpacity     onPress={() => navigation.navigate('booking')}>
            <FontAwesome name='bookmark-o' size={27} color='white' />
        </TouchableOpacity>
        </View>
        {/* Search bar section */}
        <View style={styles.searchBarContainer}>
            <FontAwesome name='search' size={24} color={Colors.PRIMARY} />
            <TextInput placeholder='Search'/>
        </View>
    </View>
    </>
  )
}

const styles = StyleSheet.create({
    userImage: {
        width: 45, 
        height: 45, 
        borderRadius: 99
    },
    container: {
        padding: 20,
        paddingTop: 60,
        marginLeft: -20,
        marginRight: -20,
        backgroundColor: Colors.PRIMARY,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        marginTop: -20
        },
    profileContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    profileMainContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    textInput: {
        padding: 7,
        paddingHorizontal: 16,
        backgroundColor: Colors.WHITE,
        borderRadius: 8,
        width: '85%',
        fontSize: 16,
        fontFamily: 'verdana'
    },
    searchBarContainer: {
        marginTop: 15,
        display: 'flex',
        flexDirection: 'row',
        gap: 15,
        padding: 10,
        paddingHorizontal: 16,
        backgroundColor: Colors.WHITE,
        borderRadius: 8,
        fontSize: 16,
        fontFamily: 'verdana'
    }
})