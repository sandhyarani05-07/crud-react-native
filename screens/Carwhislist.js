import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'

const Carwhislist = () => {
  return (
    <View style={Globalcssone.cp_conatiner}>
    <TouchableOpacity  style={Globalcssone.cp_touch} >
    <Icon name="heart" style={Globalcssone.cp_icon} />

       <Text style={Globalcssone.cp_text}>Whislist</Text>
    </TouchableOpacity>
    
    <StatusBar/>
  </View>
  )
}

export default Carwhislist

const styles = StyleSheet.create({})