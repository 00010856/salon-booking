import React, { useContext, useState, useEffect } from 'react';
import { View, Text, Button, Image, StyleSheet, FlatList, TouchableOpacity, Linking } from 'react-native';
import { AuthContext } from '../../../App';
import { Ionicons } from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Utils/Colors';
import { client } from '../../Utils/KindConfig';
import LanguageModal from './LanguageModal';


const ProfileScreen = () => {
  const navigation = useNavigation();
  const { auth, setAuth} = useContext(AuthContext);

  const [ userDetail,setUserDetail ] =useState();

  const [isLanguageModalVisible, setLanguageModalVisible] = useState(false);

    
  useEffect(() => {
      getUserDetails();
  }, [])

  const getUserDetails = async () => {
      const user = await client.getUserDetails();
      setUserDetail(user)
  }

  // Profile menu items
  const profileMenu = [
    {
      id: 1,
      name: ' My Booking',
      icon: 'bookmark-sharp',
      action: () => navigation.navigate('booking'),
    },
    {
      id: 2,
      name: ' My Favorite',
      icon: 'heart-sharp',
      action: () => navigation.navigate('favorite'),
    },
  ];

  // Function to handle logout
  const handleLogout = async () => {
    try {
      const loggedOut = await client.logout();
      if (loggedOut) {
        setAuth(false); // Update the authentication state to false
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // Need to change email
  const onMessageBtnClick = () => {
    Linking.openURL('mailto:00010856wiut@gmail.com?subject=I am looking for your support')
  }

  const onReviewBtnClick = () => {
    navigation.navigate('review')
  }

  const toggleLanguageModal = () => {
    setLanguageModalVisible(!isLanguageModalVisible);
  };

  return (
    <View style={styles.container}>
      {/* Profile information */}
      <View style={styles.profileInfo}>
        {userDetail && (
          <>
            <Image
              source={{uri:userDetail?.picture }}
              style={styles.profileImage}
            />
            <Text style={styles.nameText}>{userDetail.given_name}</Text>
            <Text style={styles.emailText}>{userDetail.email}</Text>
          </>
        )}
      </View>

      {/* Render profile menu */}
      <View style={{paddingTop: 50}}>
        <FlatList
        data={profileMenu}
        renderItem={({item, index}) => (
          <TouchableOpacity style={{display:'flex', flexDirection:'row', alignItems: 'center', gap: 10, marginBottom: 30, paddingHorizontal: 80}}
          onPress={item.action}
          >
            <Ionicons name={item.icon} size={40} color={Colors.PRIMARY} />
            <Text style={styles.menuText}>{item.name}</Text>
          </TouchableOpacity>  
        )}
        />
          <TouchableOpacity style={styles.contactButton} onPress={onReviewBtnClick}>
            <MaterialIcons name="rate-review" size={40} color={Colors.PRIMARY}/>
            <Text style={styles.menuText}> My Review</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactButton} onPress={onMessageBtnClick}>
            <Ionicons name="mail" size={40} color={Colors.PRIMARY}/>
            <Text style={styles.menuText}> Contact Us</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactButton} onPress={toggleLanguageModal}>
            <Ionicons name="globe-outline" size={40} color={Colors.PRIMARY} />
            <Text style={styles.menuText}> Language</Text>
        </TouchableOpacity>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-sharp" size={50} color={Colors.PRIMARY}/>
            <Text style={styles.menuText}>Log out</Text>
          </TouchableOpacity>
      </View>

        {/* Language Modal */}
        <LanguageModal 
        visible={isLanguageModalVisible}
        onClose={toggleLanguageModal}
      />
      
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: Colors.BACKGROUND,
  },
  profileInfo: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    marginLeft: -20,
    marginRight: -20,
    backgroundColor: Colors.PRIMARY,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -60
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 20
  },
  nameText: {
    fontFamily: 'Verdana',
    fontWeight: 'bold',
    fontSize: 20,
    marginVertical: 5,
    color: Colors.WHITE,
    marginTop: 20
  },
  emailText: {
    fontFamily: 'Verdana',
    fontSize: 18,
    marginVertical: 5,
    color: Colors.WHITE
  },
  menuText: {
    fontFamily: 'Verdana',
    fontSize: 20,
    marginVertical: 5,
    color: Colors.BLACK
  },
  menuContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  menuItem: {
    marginBottom: 10,
  },
  logoutButton: {
    display:'flex',
    flexDirection:'row', 
    alignItems: 'center', 
    gap: 10, 
    marginBottom: 30, 
    paddingHorizontal: 80,
  },
  contactButton: {
    display:'flex',
    flexDirection:'row', 
    alignItems: 'center', 
    gap: 10, 
    marginBottom: 30, 
    paddingHorizontal: 80,
  },
});

export default ProfileScreen;