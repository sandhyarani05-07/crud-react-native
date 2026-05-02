import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AntDesign } from '@expo/vector-icons';
import { Globalcssone } from './Globalcssone';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


const Carbooking = () => {
  const navigation = useNavigation();
  return (
    <View style={Globalcssone.carbooking_container}>
    
      <View style={Globalcssone.carbooking_viewone}>
      <FontAwesome name="check-circle" style={Globalcssone.carbooking_image}/>
      <Text  style={Globalcssone.carbooking_textone}>Booking Successful</Text>
      <Text  style={Globalcssone.carbooking_texttwo}>Your booking has been confirmed.</Text>
      <Text  style={Globalcssone.carbooking_texttwo}>Have a Wonderful Journey.</Text>
        <View style={Globalcssone.carbooking_viewtwo}>
            <TouchableOpacity style={Globalcssone.carbooking_toone}>
                <Text style={Globalcssone.carbooking_totext}>Bookings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={Globalcssone.carbooking_totwo}  onPress={()=>{navigation.navigate('carhome')}}>
                <Text  style={Globalcssone.carbooking_totexttwo}>Done</Text>
            </TouchableOpacity>

        </View>
      </View>
    </View>
  )
}

export default Carbooking

const styles = StyleSheet.create({})