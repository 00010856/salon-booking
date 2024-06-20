import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, Linking } from 'react-native';
import Colors from '../../Utils/Colors';

export default function ActionButton({ business }) {
  
    const actionButtonMenu = [
        {
            id: 1,
            name: 'Call',
            icon: require('./../../../assets/images/phone.png'),
            url: 'tel:' + business?.contact
        },
        {
            id: 2,
            name: 'Location',
            icon: require('./../../../assets/images/map.png'),
            url: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(business?.address)
        },
        {
            id: 3,
            name: 'Web',
            icon: require('./../../../assets/images/web.png'),
            url: business?.website
        },
    ];

    const onPressHandle = (item) => {
        Linking.openURL(item.url);
    };

    return (
        <View style={{
            backgroundColor: Colors.WHITE,
            padding: 20,
        }}>
            <FlatList 
                data={actionButtonMenu}
                numColumns={3}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        key={item.id}
                        onPress={() => onPressHandle(item)}
                        style={{
                            alignItems: 'center',
                            marginBottom: 10,
                            marginLeft: 25,
                            marginRight: 25
                        }}
                    >
                        <Image
                            source={item.icon}
                            style={{
                                width: 40,
                                height: 40,
                                resizeMode: 'contain',
                            }}
                        />
                        <Text style={{
                            fontFamily: 'Verdana',
                            color: Colors.GRAY,
                            textAlign: 'center',
                            marginTop: 3,
                        }}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}
