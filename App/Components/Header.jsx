import { View, Text, Image, TextInput, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { client } from '../Utils/KindConfig'

export default function Header() {

    const [userDetail,setUserDetail] =useState();
    
    useEffect(() => {
        getUserDetails();
    }, [])

    const getUserDetails = async () => {
        const user = await client.getUserDetails();
        setUserDetail(user)
    }
  
    return (
    <>
    <View style={{display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center'}}> 
      <Image source={{uri:userDetail?.picture}}
      style={{width: 45, height: 45, borderRadius: 99}}/>
      <View>
        <Text style={{fontSize: 18, fontFamily: 'Verdana'}}>Welcome,</Text>
        <Text style={{fontSize: 20, fontFamily: 'Verdana', fontWeight: 'bold'}}>Hello {userDetail?.given_name}</Text>
      </View>
    </View>
    <View style={styles.input}>
        <TextInput placeholder='Search'/>
    </View>
    </>
  )
}

const styles = StyleSheet.create({
    input: {

    }
})