import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { useNavigation } from '@react-navigation/native';


const Carbookings = () => {
  const navigation = useNavigation();

  return (
    <View style={Globalcssone.cp_conatiner}>
   
    <TouchableOpacity style={Globalcssone.cp_touch} onPress={()=>{navigation.navigate('crb')}}>
    <Icon name="calendar" style={Globalcssone.cp_icon} />
       <Text style={Globalcssone.cp_text}>Bookings</Text>
    </TouchableOpacity>
    
    <StatusBar/>
  </View>
  )
}

export default Carbookings

const styles = StyleSheet.create({})