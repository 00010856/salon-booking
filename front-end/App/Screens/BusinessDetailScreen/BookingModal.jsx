import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, ScrollView, KeyboardAvoidingView, Platform, Alert, ToastAndroid } from 'react-native';
import Colors from '../../Utils/Colors';
import { Ionicons } from '@expo/vector-icons';
import CalendarPicker from "react-native-calendar-picker";
import Heading from '../../Components/Heading';
import { addDoc, collection, doc } from 'firebase/firestore';
import { db } from '../../Configs/FirebaseConfig';
import { client } from '../../Utils/KindConfig';

export default function BookingModal({ hideModal, service }) {
    const [timeList, setTimeList] = useState([]);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [note, setNote] = useState('');
    const [userDetail, setUserDetail] = useState(null);

    useEffect(() => {
        getTime();
        getUserDetails();
    }, []);

    const getUserDetails = async () => {
        try {
            const user = await client.getUserDetails();
            setUserDetail(user);
        } catch (error) {
            console.error('Error fetching user details:', error);
        }
    };

    const getTime = () => {
        const timeList = [];
        for (let i = 9; i <= 12; i++) {
            timeList.push({ time: `${i}:00 AM` });
            timeList.push({ time: `${i}:30 AM` });
        }
        for (let i = 1; i <= 8; i++) {
            timeList.push({ time: `${i}:00 PM` });
            timeList.push({ time: `${i}:30 PM` });
        }
        setTimeList(timeList);
    };

    const formatDate = (date) => {
        const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
        return date.toLocaleDateString('en-GB', options);
    };

    const handleBookAppointment = async () => {
        if (!selectedDate || !selectedTime || !service || !service.businessid || !userDetail) {
            const message = "Please select date and time!";
            if (Platform.OS === 'android') {
                ToastAndroid.show(message, ToastAndroid.SHORT);
            } else {
                Alert.alert('Message', message);
            }
            console.error("Invalid service data:", service);
            return;
        }
    
        try {
            // Construct references
            const businessRef = doc(db, 'BusinessList', service.businessid);
    
            // Convert selected date and time to JavaScript Date object
            const bookingDateTime = new Date(selectedDate);
            const [hours, minutes] = selectedTime.split(':');
            bookingDateTime.setHours(parseInt(hours));
            bookingDateTime.setMinutes(parseInt(minutes));
    
            console.log("Selected Date:", selectedDate);
            console.log("Selected Time:", selectedTime);
            console.log("Booking Date and Time:", bookingDateTime);
    
            const currentDateTime = new Date();
            console.log("Current Date and Time:", currentDateTime);
    
            // Check if booking date and time have passed
            if (currentDateTime > bookingDateTime) {
                if (Platform.OS === 'android') {
                    ToastAndroid.show("Please select a future date and time!", ToastAndroid.LONG);
                } else {
                    Alert.alert('Error', "Please select a future date and time!");
                }
                return;
            }
    
            // Determine booking status
            let bookingStatus = 'Booked';
            if (currentDateTime > bookingDateTime) {
                bookingStatus = 'Completed';
            }
    
            console.log("Booking Status:", bookingStatus);
    
            // Add booking to Firestore
            const bookingRef = await addDoc(collection(db, 'Booking'), {
                userName: userDetail?.given_name,
                userEmail: userDetail?.email,
                date: formatDate(selectedDate),
                time: selectedTime,
                note: note,
                businessList: businessRef,
                service: {
                    Category: service.Category,
                    Price: service.Price,
                    ServiceName: service.ServiceName,
                },
                bookingStatus: bookingStatus,
                businessid: service.businessid,
            });
    
            // Retrieve the auto-generated booking ID
            console.log("Booking added with ID: ", bookingRef.id);
    
            if (Platform.OS === 'android') {
                ToastAndroid.show("Booking added successfully!", ToastAndroid.SHORT);
            } else {
                Alert.alert('Success', "Booking added successfully!");
            }
    
            // Close the modal after successful booking
            hideModal();
    
        } catch (error) {
            console.error("Error adding booking: ", error);
    
            if (Platform.OS === 'android') {
                ToastAndroid.show("Error adding booking. Please try again.", ToastAndroid.SHORT);
            } else {
                Alert.alert('Error', "Error adding booking. Please try again.");
            }
        }
    };

    return (
        <ScrollView style={{backgroundColor: Colors.BACKGROUND}}>
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={styles.headerContainer}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => hideModal()}
                    >
                        <Ionicons name="arrow-back-outline" size={30} color="white" />
                        <Text style={styles.text}>Booking</Text>
                    </TouchableOpacity>
                </View>
                {/* Calendar Section */}
                <Heading text={'  Select Date'} />
                <View style={styles.calendarContainer}>
                    <CalendarPicker
                        onDateChange={setSelectedDate}
                        width={340}
                        minDate={Date.now()}
                        todayBackgroundColor={Colors.SECONDARY}
                        todayTextStyle={{ color: Colors.WHITE }}
                        selectedDayColor={Colors.PRIMARY}
                        selectedDayTextColor={Colors.WHITE}
                    />
                </View>
                {/* Time Select Section */}
                <View style={styles.timeSelectContainer}>
                    <Heading text={'Select Time'} />
                    <FlatList
                        data={timeList}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ marginLeft: 15 }}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.timeButton, selectedTime === item.time && styles.selectedTime]}
                                onPress={() => setSelectedTime(item.time)}
                            >
                                <Text style={[styles.timeButtonText, selectedTime === item.time ? styles.selectedText : styles.unSelectedText]}>
                                    {item.time}
                                </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
                {/* Note Section */}
                <View style={styles.noteContainer}>
                    <Heading text={'Write Note'} />
                    <TextInput
                        placeholder='Note'
                        style={styles.noteText}
                        numberOfLines={4}
                        multiline={true}
                        value={note}
                        onChangeText={(text) => setNote(text)}
                    />
                </View>
                {/* Book Button */}
                <TouchableOpacity
                    style={styles.bookButton}
                    onPress={handleBookAppointment}
                >
                    <Text style={{ color: Colors.WHITE, fontSize: 16, fontWeight: 'bold' }}>Book</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.BACKGROUND,
    },
    headerContainer: {
        backgroundColor: Colors.PRIMARY,
        paddingTop: 58,
        paddingHorizontal: 20,
        paddingBottom: 10,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    text: {
        fontSize: 18,
        fontFamily: 'Verdana',
        fontWeight: 'bold',
        color: Colors.WHITE,
        marginLeft: 10,
    },
    calendarContainer: {
        backgroundColor: Colors.ICON,
        padding: 20,
        borderRadius: 15,
        marginHorizontal: 20,
        marginBottom: 20,
    },
    timeSelectContainer: {
        marginLeft: 10,
        marginBottom: 20,
    },
    timeButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: Colors.PRIMARY,
        borderRadius: 20,
        fontFamily: 'Verdana',
        marginRight: 10,
    },
    selectedTime: {
        backgroundColor: Colors.PRIMARY,
        borderColor: Colors.PRIMARY,
    },
    timeButtonText: {
        fontFamily: 'Verdana',
    },
    selectedText: {
        color: Colors.WHITE,
    },
    unSelectedText: {
        color: Colors.PRIMARY,
    },
    noteContainer: {
        marginLeft: 10,
        marginRight: 10,
        marginBottom: 20,
    },
    noteText: {
        borderRadius: 15,
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 15,
        fontFamily: 'Verdana',
        fontSize: 14,
        borderColor: Colors.PRIMARY,
        marginLeft: 15,
        marginRight: 15,
    },
    bookButton: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.PRIMARY,
        borderRadius: 20,
        paddingVertical: 12,
        marginHorizontal: 25,
        marginBottom: 20,
        marginTop: 5,
    },
});
