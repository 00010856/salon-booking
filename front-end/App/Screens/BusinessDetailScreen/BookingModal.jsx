import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../../Utils/Colors'
import { Ionicons } from '@expo/vector-icons';
import CalendarPicker from "react-native-calendar-picker";
import Heading from '../../Components/Heading';


export default function BookingModal({hideModal}) {
  
    const [timeList, setTimeList] = useState();
    const [selectedTime, setSelectedTime] = useState();
    const [selectedDate, setSelectedDate] = useState();

    useEffect(() => {
        getTime();
    }, [])

    const getTime = () => {
        const timeList=[];
        for(let i=9; i<=12; i++){
            timeList.push({
                time: i+':00 AM'
            })
            timeList.push({
                time: i+':30 AM'
            })
        }
        for(let i=1; i<=8; i++){
            timeList.push({
                time: i+':00 PM'
            })
            timeList.push({
                time: i+':30 PM'
            })
        }
        setTimeList(timeList);
    }
  
  
    return (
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
      <Heading 
        text={'  Select Date'}/>
      <View style={styles.calendarContainer}>
        <CalendarPicker 
            onDateChange={setSelectedDate}
            width={340}
            minDate={Date.now()}
            todayBackgroundColor={Colors.SECONDARY}
            todayTextStyle={{color: Colors.WHITE}}
            selectedDayColor={Colors.PRIMARY}
            selectedDayTextColor={Colors.WHITE}
        />
      </View>
      {/* Time Select Section */}
      <View>
        <Heading text={'  Select Time'}/>
        <FlatList
            data={timeList}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={{marginLeft: 20}}
            renderItem={({item, index}) => (
                <TouchableOpacity style={{marginRight: 10}}
                    onPress={() => setSelectedTime(item.time)}
                >
                    <Text style={[selectedTime==item.time?
                    styles.selectedTime:styles.unSelectedTime]}>{item.time}</Text>
                </TouchableOpacity>
            )}
        />
      </View>
    </View>
  )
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
        marginLeft: 20,
        marginRight: 20,
      },
      selectedTime: {
        padding: 10,
        borderWidth: 1,
        borderColor: Colors.PRIMARY,
        borderRadius: 20,
        color: Colors.WHITE,
        backgroundColor: Colors.PRIMARY,
        fontFamily: 'Verdana'
      },
      unSelectedTime: {
        padding: 10,
        borderWidth: 1,
        borderColor: Colors.PRIMARY,
        borderRadius: 20,
        color: Colors.PRIMARY,
        fontFamily: 'Verdana'
      }
})