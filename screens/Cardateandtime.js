import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView, Switch, Modal, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Globalcssone } from './Globalcssone';
import { FontAwesome } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {Calendar, LocaleConfig} from 'react-native-calendars';
const Cardateandtime = () => {
    const [selected, setSelected] = useState('');
    const [isEnabled, setIsEnabled] = useState(false);
    const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
    const [showEndTimeDropdown, setShowEndTimeDropdown] = useState(false);
    const [selectedStartTime, setSelectedStartTime] = useState('10:00 AM');
    const [selectedEndTime, setSelectedEndTime] = useState('05:00 PM');
    const [showStartDateCalendar, setShowStartDateCalendar] = useState(false);
    const [showEndDateCalendar, setShowEndDateCalendar] = useState(false);
    const [selectedStartDate, setSelectedStartDate] = useState('2024-05-07');
    const [selectedEndDate, setSelectedEndDate] = useState('2024-05-10');

    const navigation = useNavigation();

    const toggleSwitch = () => setIsEnabled(previousState => !previousState);

    const toggleStartTimeDropdown = () => {
        setShowStartTimeDropdown(!showStartTimeDropdown);
    };

    const toggleEndTimeDropdown = () => {
        setShowEndTimeDropdown(!showEndTimeDropdown);
    };

    const handleStartTimeSelect = (time) => {
        setSelectedStartTime(time);
        setShowStartTimeDropdown(false);
    };

    const handleEndTimeSelect = (time) => {
        setSelectedEndTime(time);
        setShowEndTimeDropdown(false);
    };
    const handleStartDateCalendarToggle = () => {
        setShowStartDateCalendar(!showStartDateCalendar);
    };
    const handleEndDateCalendarToggle = () => {
        setShowEndDateCalendar(!showEndDateCalendar);
    };
  
   

    return (
        <View style={Globalcssone.date_container}>
            {/* ---------------view one--------------------- */}
            <View style={Globalcssone.crp_viewone}>
                <TouchableOpacity style={Globalcssone.crp_voto} onPress={() => { navigation.navigate('cardetails') }}>
                    <FontAwesome name="angle-left" style={Globalcssone.crp_la} />
                </TouchableOpacity>
                <Text style={Globalcssone.crp_vot}>Date & Time</Text>
            </View>
            {/* -----------------------view two--------------------------- */}
            <View style={Globalcssone.date_viewtwo}>
                <View>
                    <Text style={Globalcssone.date_viewtwotext}>Book with Driver</Text>
                    <Text style={Globalcssone.date_viewtwotexttwo}>Don't have a driver? Book with a driver.</Text>
                </View>
                <View >
                    <Switch
                        trackColor={{ false: '#DADADA', true: '#FF5722' }}
                        thumbColor={isEnabled ? '#FF5722' : '#DADADA'}
                        ios_backgroundColor="#DADADA"
                        onValueChange={toggleSwitch}
                        value={isEnabled}
                    />
                </View>
            </View>
            {/* --------------------------view three------------------------------------- */}
            <View style={Globalcssone.date_viewthree}>
            <View style={Globalcssone.date_viewthreeone}>
                <View >
                    <Text style={Globalcssone.date_start_date_view}>Starting Date</Text>
                    <TouchableOpacity style={Globalcssone.date_starting_tp} onPress={handleStartDateCalendarToggle}>
                    <FontAwesome5 name="calendar-alt" style={Globalcssone.date_calender_icon} />
                  
                    {showStartDateCalendar && (
                        <Calendar style={Globalcssone.date_calender_to}
                            onDayPress={day => {
                                setSelectedStartDate(day.dateString);
                                setShowStartDateCalendar(false);
                            }}
                            markedDates={{
                                [selected]: { selected: true, disableTouchEvent: true,  }
                            }}
                        />
                    )}
                    <Text style={Globalcssone.date_date_text}>{selectedStartDate}</Text>
                    
                </TouchableOpacity>

                </View>
                <View  style={Globalcssone.date_viewthreetwo}>
                    <Text style={Globalcssone.date_start_date_view}>Ending Date</Text>
                    <TouchableOpacity style={Globalcssone.date_starting_tp} onPress={handleEndDateCalendarToggle}>
                        <FontAwesome5 name="calendar-alt" style={Globalcssone.date_calender_icon} />
                        {showEndDateCalendar && (
                            <Calendar style={Globalcssone.date_end_calender_to}
                                onDayPress={day => {
                                    setSelectedEndDate(day.dateString);
                                    setShowEndDateCalendar(false);
                                }}
                                markedDates={{
                                    [selected]: { selected: true, disableTouchEvent: true, selectedDotColor: 'orange' }
                                }}
                            />
                        )}
                        <Text style={Globalcssone.date_date_text}>{selectedEndDate}</Text>
                    </TouchableOpacity>
                </View>

            </View>

        </View>

            {/* ----------------------view four--------------------------- */}
            <View style={Globalcssone.date_viewfour}>
                <View style={Globalcssone.date_viewthreeone}>
                    <View >
                        <Text style={Globalcssone.date_start_date_view}>Start Time</Text>
                        <TouchableOpacity style={Globalcssone.date_starting_tp} onPress={toggleStartTimeDropdown}>
                            <Feather name="clock" style={Globalcssone.date_calender_icon} />
                            <Text style={Globalcssone.date_date_text}>{selectedStartTime}</Text>
                            <FontAwesome name="angle-down" style={Globalcssone.date_downarrow_icon} />
                        </TouchableOpacity>
                    </View>
                    <View style={Globalcssone.date_viewthreetwo}>
                        <Text style={Globalcssone.date_start_date_view}>End Time</Text>
                        <TouchableOpacity style={Globalcssone.date_starting_tp} onPress={toggleEndTimeDropdown}>
                            <Feather name="clock" style={Globalcssone.date_calender_icon} />
                            <Text style={Globalcssone.date_date_text}>{selectedEndTime}</Text>
                            <FontAwesome name="angle-down" style={Globalcssone.date_downarrow_icon} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            {/* ------------------------------view five-------------------------------------- */}
            <View style={Globalcssone.date_viewfive}>
                <Text style={Globalcssone.date_start_date_view}>Delivery location</Text>
                <TouchableOpacity style={Globalcssone.date_delivery_to}>
                    <Ionicons name="location-outline" style={Globalcssone.date_map_icon} />
                    <Text style={Globalcssone.date_address}>28/5,Trustpuram, Kodambakkam,Chennai-24</Text>
                </TouchableOpacity>
            </View>
            {/* ------------------------view six--------------------------- */}
            <View style={Globalcssone.date_viewsix}>
                <Text style={Globalcssone.date_start_date_view}>Return location</Text>
                <TouchableOpacity style={Globalcssone.date_delivery_to}>
                    <Ionicons name="location-outline" style={Globalcssone.date_map_icon} />
                    <Text style={Globalcssone.date_address}>28/5,Trustpuram, Kodambakkam,Chennai-24</Text>
                </TouchableOpacity>
            </View>
            {/* -------------------------view seven-------------------------- */}
            <View style={Globalcssone.date_viewseven}>
                <TouchableOpacity style={Globalcssone.date_button} onPress={() => { navigation.navigate('summary') }}>
                    <Text style={Globalcssone.date_button_text}>Rent Now</Text>
                </TouchableOpacity>
            </View>
            {/* ---------------------- Modal for Start Time Dropdown ------------------------ */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showStartTimeDropdown}
                onRequestClose={() => setShowStartTimeDropdown(false)}
            >
                <View style={Globalcssone.date_start_centeredView}>
                    <View style={Globalcssone.date_start_modalView}>
                        <FlatList
                            data={['01:00 AM', '02:00 AM', '03:00 AM','04:00 AM', '05:00 AM', '06:00 AM','7:00 AM', '08:00 AM', '09:00 AM','10:00 AM', '11:00 AM', '12:00 AM','01:00 PM', '02:00 PM', '03:00 PM','04:00 PM', '05:00 PM', '06:00 PM','7:00 PM', '08:00 PM', '09:00 PM','10:00 PM', '11:00 PM', '12:00 PM']} 
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={Globalcssone.date_start_optionItem}
                                    onPress={() => handleStartTimeSelect(item)}
                                >
                                    <Text>{item}</Text>
                                </TouchableOpacity>
                            )}
                            keyExtractor={(item) => item}
                        />
                    </View>
                </View>
            </Modal>
            {/* ---------------------- Modal for End Time Dropdown ------------------------ */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showEndTimeDropdown}
                onRequestClose={() => setShowEndTimeDropdown(false)}
            >
                <View style={Globalcssone.date_start_centeredView}>
                    <View style={Globalcssone.date_end_modalView}>
                        <FlatList
                            data={['01:00 AM', '02:00 AM', '03:00 AM','04:00 AM', '05:00 AM', '06:00 AM','7:00 AM', '08:00 AM', '09:00 AM','10:00 AM', '11:00 AM', '12:00 AM','01:00 PM', '02:00 PM', '03:00 PM','04:00 PM', '05:00 PM', '06:00 PM','7:00 PM', '08:00 PM', '09:00 PM','10:00 PM', '11:00 PM', '12:00 PM']} // Example dropdown options
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={Globalcssone.date_start_optionItem}
                                    onPress={() => handleEndTimeSelect(item)}
                                >
                                    <Text>{item}</Text>
                                </TouchableOpacity>
                            )}
                            keyExtractor={(item) => item}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default Cardateandtime

const styles = StyleSheet.create({
   
});
