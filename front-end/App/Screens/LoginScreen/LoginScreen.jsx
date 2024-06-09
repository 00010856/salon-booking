import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useContext } from 'react'
import Colors from '../../Utils/Colors'
import { client } from '../../Utils/KindConfig';
import { AuthContext } from '../../../App';
import * as SecureStore from 'expo-secure-store';

export default function LoginScreen() {
  
  const {auth,setAuth} = useContext(AuthContext);
  
  const handleSignUp = async () => {
    const token = await client.register();
    if (token) {
      console.log("Authenticate Successfully!")
      setAuth(true)
      // User was authenticated
    }
  };
  
  const handleSignIn = async () => {
    const token = await client.login();
    if (token) {
      console.log("Authenticate Successfully!")
      setAuth(true)
      // User was authenticated
    }
  };
  
  return (
    <View style={{alignItems:'center', backgroundColor: Colors.LIGHTPURPLE}}>
          <Image source={require('./../../../assets/images/salon illustration.png')}
                 style={styles.loginImage}/>
          <View style= {styles.subContainer}> 
            <Text style={{fontFamily: 'Verdana', fontSize: 40, color: Colors.BLACK, fontWeight: 'bold'}}>
             WELCOME TO
                <Text style={{color: Colors.PRIMARY}}> UzBook</Text>
             </Text>
            <Text style={{fontFamily: 'Verdana', fontSize: 20, color: Colors.BLACK, marginTop: 20}}>Explore salon in your area!</Text>

            <TouchableOpacity onPress={handleSignIn} style={styles.button}>
              <Text style={{textAlign: 'center', fontFamily: 'Verdana', color: Colors.WHITE, fontWeight: 'bold', fontSize: 20}}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleSignUp}>
              <Text style={{textAlign: 'center', fontFamily: 'Verdana', color: Colors.PRIMARY, fontWeight: 'bold', fontSize: 18, marginTop: 20}}>Create New Account</Text>
            </TouchableOpacity>


          </View>
    </View>
  )

  
}

const styles = StyleSheet.create({
  loginImage: {
    width: '90%',
    height: 350,
    marginTop: 50,
     //{width: '100%', height: 400, objectFit: 'cover'}
  },
  subContainer: {
    width: '100%',
    backgroundColor: Colors.WHITE,
    height: '100%',
    marginTop: 30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
    padding: 20
  },
  button:{
    padding: 16,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 99,
    marginTop: 60
  }
});

