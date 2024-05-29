import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Colors from './App/Utils/Colors';
import LoginScreen from './App/Screens/LoginScreen/LoginScreen';
import { client } from './App/Utils/KindConfig';
import { createContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigation from './App/Navigations/TabNavigation';

export const AuthContext=createContext();

export default function App() {
  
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
    backgroundColor: Colors.WHITE,
    paddingTop:70
  },
});
