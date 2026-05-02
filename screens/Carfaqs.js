import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Carfaqs = () => {
  return (
    <View style={Globalcssone.cp_conatiner}>
     
      <TouchableOpacity style={Globalcssone.cp_touch}>
         <MaterialCommunityIcons name="message-question-outline"  style={Globalcssone.cf_icon}  />
         <Text style={Globalcssone.cp_text}>FAQs</Text>
      </TouchableOpacity>
      
      <StatusBar/>
    </View>
  )
}

export default Carfaqs

const styles = StyleSheet.create({})