import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../../Utils/Colors';
import * as WebBrowser from "expo-web-browser";
import { useOAuth } from "@clerk/clerk-expo";
import { useWarmUpBrowser } from '../../hooks/useWarmUpBrowser';

WebBrowser.maybeCompleteAuthSession();

export default function Login() {
  useWarmUpBrowser();

  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });

  const onPress = React.useCallback(async () => {
    try {
      const { createdSessionId, signIn, signUp, setActive } =
        await startOAuthFlow();

      if (createdSessionId) {
        setActive({ session: createdSessionId });
      } else {
        // Use signIn or signUp for next steps such as MFA
      }
    } catch (err) {
      console.error("OAuth error", err);
    }
  }, []);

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
          <Text style={{fontWeight: 'bold'}}>UzBook</Text>
          <Text style={{fontFamily: 'Verdana', fontSize: 16, color: Colors.WHITE, textAlign: 'center'}}> is the easiest way to find salon and make a reservation which delivers you a professional service</Text>
        </Text>

        <TouchableOpacity style={styles.buttonContainer} onPress={onPress}>
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loginImage: {
    width: 400,
    height: 350,
    marginTop: 120,
    borderWidth: 4,
    borderColor: Colors.SECONDARY,
    borderRadius: 15
  },
  subContainer: {
    width: '100%',
    backgroundColor: Colors.PRIMARY,
    height: '70%',
    marginTop: 80,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 60,
    padding: 20
  },
  buttonContainer: {
    backgroundColor: Colors.WHITE,
    borderRadius: 50,
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 30
  },
  buttonText: {
    color: Colors.PRIMARY,
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Verdana'
  }

});
