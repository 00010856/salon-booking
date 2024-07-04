import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, TextInput, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../Configs/FirebaseConfig';
import Colors from '../Utils/Colors';
import _ from 'lodash'; 
import { client } from '../Utils/KindConfig';

const DEBOUNCE_DELAY = 300; 

export default function Header() {
    const [userDetail, setUserDetail] = useState(null);
    const [searchText, setSearchText] = useState('');
    const [searchResults, setSearchResults] = useState(null); 
    const [loading, setLoading] = useState(false);
    const [businessList, setBusinessList] = useState([]); 

    const navigation = useNavigation();

    useEffect(() => {
        getUserDetails();
        fetchBusinessList(); 
    }, []);

    const getUserDetails = async () => {
        const user = await client.getUserDetails();
        setUserDetail(user);
    };

    const fetchBusinessList = async () => {
        try {
            const q = query(collection(db, 'BusinessList'));
            const querySnapshot = await getDocs(q);
            const businesses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setBusinessList(businesses);
        } catch (error) {
            console.error('Error fetching business list:', error);
        }
    };

    const debounceSearch = useCallback(
        _.debounce((text) => {
            if (text.trim().length > 0) {
                const searchText = text.trim().toLowerCase().replace(/\s+/g, ''); // Remove spaces
                const filteredBusinesses = businessList.filter(business =>
                    business.name.toLowerCase().replace(/\s+/g, '').indexOf(searchText) !== -1
                );
                setSearchResults(filteredBusinesses);
            } else {
                setSearchResults(null); // Clear search results if text is empty
            }
        }, DEBOUNCE_DELAY),
        [businessList]
    );
    
    
    const handleSearchChange = (text) => {
        setSearchText(text);
        debounceSearch(text);
    };

    const navigateToBusinessDetail = (businessId) => {
        navigation.navigate('business-detail', { businessid: businessId });
    };

    const clearSearchResults = () => {
        setSearchResults(null); 
    };

    return (
        <View style={styles.container}>
            {/* Profile Section */}
            <View style={styles.profileMainContainer}>
                <View style={styles.profileContainer}>
                    <Image source={{ uri: userDetail?.picture }} style={styles.userImage} />
                    <View>
                        <Text style={{ fontSize: 18, fontFamily: 'Verdana', color: Colors.WHITE }}>Welcome,</Text>
                        <Text style={{ fontSize: 20, fontFamily: 'Verdana', fontWeight: 'bold', color: Colors.WHITE }}>{userDetail?.given_name}</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('booking')}>
                    <FontAwesome name='bookmark-o' size={27} color='white' />
                </TouchableOpacity>
            </View>
            {/* Search bar section */}
            <View style={styles.searchBarContainer}>
                <FontAwesome name='search' size={24} color={Colors.PRIMARY} />
                <TextInput
                    style={styles.textInput}
                    placeholder='Search'
                    value={searchText}
                    onChangeText={handleSearchChange}
                    onBlur={clearSearchResults} 
                />
            </View>
            {/* Display Search Results */}
            <View style={styles.searchResultsContainer}>
                {loading && <ActivityIndicator size='large' color={Colors.PRIMARY} />}
                {searchResults && searchResults.length > 0 && (
                    <FlatList
                        data={searchResults}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.businessItem} onPress={() => navigateToBusinessDetail(item.id)}>
                                <Text style={styles.businessName}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                )}
                {searchResults && searchResults.length === 0 && (
                    <Text style={styles.noResultsText}>No results found</Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    userImage: {
        width: 45,
        height: 45,
        borderRadius: 99,
    },
    container: {
        padding: 20,
        paddingTop: 60,
        marginLeft: -20,
        marginRight: -20,
        backgroundColor: Colors.PRIMARY,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        marginTop: -20,
    },
    profileContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    profileMainContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textInput: {
        flex: 1,
        padding: 7,
        paddingHorizontal: 16,
        backgroundColor: Colors.WHITE,
        borderRadius: 8,
        fontSize: 16,
        fontFamily: 'verdana',
        marginLeft: 10,
    },
    searchResultsContainer: {
        flex: 1,
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: Colors.GRAY, 
        paddingTop: 10, 
    },
    businessItem: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: Colors.GRAY, 
    },
    businessName: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Verdana',
        color: Colors.BLACK,
    },
    noResultsText: {
        textAlign: 'center',
        paddingVertical: 20,
        fontSize: 16,
        fontFamily: 'Verdana',
        color: Colors.BLACK,
    },
    searchBarContainer: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        backgroundColor: Colors.WHITE,
        borderRadius: 8,
        borderWidth: 1,
        padding: 3,
        borderColor: Colors.GRAY, 
    },
    searchResultsContainer: {
        flex: 1,
        marginTop: 10,
    },
});
