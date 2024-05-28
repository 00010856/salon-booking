import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Colors from '../../Utils/Colors';

export default function Login() {
  return (
    <View style={{alignItems: 'center'}}>
      <Image
        source={require('./../../../assets/images/salon illustration.png')}
        style={styles.loginImage}
      />
      <View style={styles.subContainer}>
        <Text style={{fontFamily: 'Verdana', fontSize: 23, fontWeight: 'bold', color: Colors.WHITE, textAlign: 'center'}}>
          Explore salon in your area!
        </Text>
        <Text style={{fontFamily: 'Verdana', fontSize: 16, color: Colors.WHITE, textAlign: 'center', marginTop: 20}}>
          <Text style={{fontWeight: 'bold'}}>BookUz</Text>
          <Text style={{fontFamily: 'Verdana', fontSize: 16, color: Colors.WHITE, textAlign: 'center'}}> is the easiest way to find salon and make a reservation which delivers you a professional service</Text>
        </Text>

        <View style={styles.buttonContainer}>
          <Text style={styles.buttonText}>Start</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loginImage: {
    width: 420,
    height: 350,
    marginTop: 100,
    borderWidth: 4,
    borderColor: Colors.SECONDARY,
    borderRadius: 15
  },
  subContainer: {
    width: '100%',
    backgroundColor: Colors.PRIMARY,
    height: '70%',
    marginTop: 110,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 60,
    padding: 20
  },
  buttonContainer: {
    backgroundColor: Colors.SECONDARY,
    borderRadius: 50,
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 30
  },
  buttonText: {
    color: Colors.WHITE,
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Verdana'
  }

});
