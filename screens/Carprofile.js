import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { useNavigation } from '@react-navigation/native';


const Carprofile = () => {
  const navigation = useNavigation();

  return (
    <View style={Globalcssone.cp_conatiner}>
     
      <TouchableOpacity style={Globalcssone.cp_touch}  onPress={()=>{navigation.navigate('crp')}}>
         <Icon name="user" style={Globalcssone.cp_icon} />
         <Text style={Globalcssone.cp_text}>profiles</Text>
      </TouchableOpacity>
      
      <StatusBar/>
    </View>
  )
}

export default Carprofile

const styles = StyleSheet.create({})