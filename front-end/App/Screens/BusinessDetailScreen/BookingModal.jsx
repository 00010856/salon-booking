import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Colors from '../../Utils/Colors';
import { Ionicons } from '@expo/vector-icons';
import CalendarPicker from "react-native-calendar-picker";
import Heading from '../../Components/Heading';

export default function BookingModal({ hideModal, service }) {

    const [timeList, setTimeList] = useState([]);
    const [selectedTime, setSelectedTime] = useState();
    const [selectedDate, setSelectedDate] = useState();
    const [note, setNote] = useState('');

    useEffect(() => {
        getTime();
    }, []);

    const getTime = () => {
        const timeList = [];
        for(let i = 9; i <= 12; i++) {
            timeList.push({
                time: i + ':00 AM'
            });
            timeList.push({
                time: i + ':30 AM'
            });
        }
        for(let i = 1; i <= 8; i++) {
            timeList.push({
                time: i + ':00 PM'
            });
            timeList.push({
                time: i + ':30 PM'
            });
        }
        setTimeList(timeList);
    };

    const handleBookAppointment = () => {
        console.log('Selected Date:', selectedDate);
        console.log('Selected Time:', selectedTime);
        console.log('Note:', note);
        console.log('Service:', service);
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            enabled
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.container}>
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
                        <Heading text={'Write Note'}/>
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
                        <Text style={{ color: Colors.WHITE, 
                            fontSize: 16, fontWeight: 'bold' }}>Book</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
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
