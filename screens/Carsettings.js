import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { Feather } from '@expo/vector-icons';

const Carsettings = () => {
  return (
    <View style={Globalcssone.cp_conatiner}>     
    <TouchableOpacity style={Globalcssone.cp_touch}>
       <Feather name="settings"  style={Globalcssone.cp_icon} />
       <Text style={Globalcssone.cp_text}>Settings</Text>
    </TouchableOpacity>
    
    <StatusBar/>
  </View>
  )
}

export default Carsettings

const styles = StyleSheet.create({})