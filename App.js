import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Colors from './App/Utils/Colors';
import LoginScreen from './App/Screens/LoginScreen/LoginScreen';
import { client } from './App/Utils/KindConfig';
import { createContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigation from './App/Navigations/TabNavigation';
import { useFonts } from 'expo-font';

export const AuthContext=createContext();

export default function App() {
  
  const [fontsLoaded] = useFonts({
    'Outfit': require('./assets/fonts/Outfit-Regular.ttf'),
    'Outfit-medium': require('./assets/fonts/Outfit-Medium.ttf'),
    'Outfit-bold': require('./assets/fonts/Outfit-Bold.ttf'),
    'Poppins': require('./assets/fonts/Poppins-Regular.ttf'),
    'Poppins-medium': require('./assets/fonts/Poppins-Medium.ttf'),
    'Poppins-bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Verdana': require('./assets/fonts/Verdana.ttf'),
  })
  
  const [auth,setAuth] = useState(false);
  
  useEffect(() => {
    checkAuthenticate();
  },[auth]);
  
  const checkAuthenticate = async () => {
    // Using `isAuthenticated` to check if the user is authenticated or not
    if (await client.isAuthenticated) {
      const userProfile = await client.getUserDetails();
      setAuth(true)
      console.log(userProfile);
      console.log("Authenticated!")
      // Need to implement, e.g: call an api, etc...
    } else {
      setAuth(false)
    }
  };
  
  
  return (
    <View style={styles.container}>
        <AuthContext.Provider value={{auth,setAuth}}>
        <NavigationContainer>
            {auth? <TabNavigation/>:<LoginScreen/>}
        </NavigationContainer>
        </AuthContext.Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE
  },
});
