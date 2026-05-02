import { StatusBar, StyleSheet, Text, View,TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons';
import { Globalcssone } from './Globalcssone';
import { useNavigation } from '@react-navigation/native';

const Paymentoptions = () => {
    
        const navigation = useNavigation();
  return (
    <View style={Globalcssone.otp_container}>
    {/* ---------------view one----------------- */}
   <View style={Globalcssone.crp_viewone}>
    <TouchableOpacity  style={Globalcssone.otp_voto}  onPress={()=>{navigation.navigate('carhome')}}>
    <FontAwesome name="angle-left" style={Globalcssone.crp_la}/>
    </TouchableOpacity>
    <Text style={Globalcssone.crp_vot}>Payment</Text>  
   </View>

  {/* -------------------view two-------------------- */}

  <View style={Globalcssone.otp_viewtwo}>
    <Text  style={Globalcssone.otp_twotext}>OTP Verification</Text>
    <TextInput placeholder='Enter OTP' style={Globalcssone.otp_textinput}></TextInput>
    <Text  style={Globalcssone.otp_receive}>Didn't received OTP? <Text style={Globalcssone.otp_resend}>Resend</Text></Text>

  </View>
  {/* //------------------last tab--------------- */}
  <View style={Globalcssone.otp_last}>
    <TouchableOpacity style={Globalcssone.otp_confirm}>
        <Text style={Globalcssone.otp_lasttext}>Confirm</Text>
    </TouchableOpacity>
  </View>
  <StatusBar/>
  </View>
  )
}

export default Paymentoptions

const styles = StyleSheet.create({})