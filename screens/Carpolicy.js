import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { FontAwesome6 } from '@expo/vector-icons';

const Carpolicy = () => {
  return (
     <View style={Globalcssone.cp_conatiner}>
     
      <TouchableOpacity style={Globalcssone.cp_touch}>
         {/* <Icon name="note-sticky" style={Globalcssone.cp_icon} /> */}
         <FontAwesome6 name="note-sticky"  style={Globalcssone.cpolicy_icon}  />
         <Text style={Globalcssone.cp_text}>Policy</Text>
      </TouchableOpacity>
      
      <StatusBar/>
    </View>
  )
}

export default Carpolicy

const styles = StyleSheet.create({})