import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { AntDesign } from '@expo/vector-icons';

const Carrate = () => {
  return (
    <View style={Globalcssone.cp_conatiner}>
     
    <TouchableOpacity style={Globalcssone.cp_touch}>
       <AntDesign name="like2" style={Globalcssone.cp_icon}/>
       <Text style={Globalcssone.cp_text}>Rate our App</Text>
    </TouchableOpacity>
    
    <StatusBar/>
  </View>
  )
}

export default Carrate

const styles = StyleSheet.create({})