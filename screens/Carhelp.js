import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Carhelp = () => {
  return (
    <View style={Globalcssone.cp_conatiner}>
     
    <TouchableOpacity style={Globalcssone.cp_touch}>
       <MaterialCommunityIcons name="message-alert" style={Globalcssone.cp_icon} />
       <Text style={Globalcssone.cp_text}>Help & Support</Text>
    </TouchableOpacity>
    
    <StatusBar/>
  </View>
  )
}

export default Carhelp

const styles = StyleSheet.create({})