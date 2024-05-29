import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../Utils/Colors'

export default function LoginScreen() {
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

            <TouchableOpacity onPress={()=> console.log("Click Sign In")} style={styles.button}>
              <Text style={{textAlign: 'center', fontFamily: 'Verdana', color: Colors.WHITE, fontWeight: 'bold', fontSize: 20}}>Sign In</Text>
            </TouchableOpacity>

            <Text style= {{marginTop: 10, color: Colors.PRIMARY, textAlign: 'center', fontFamily: 'Verdana', fontSize: 18, fontWeight: 'bold'}}> Create New Account</Text>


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

