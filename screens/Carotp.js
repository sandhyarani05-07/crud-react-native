import React, { useState, useEffect } from 'react';
import { StatusBar, StyleSheet, Text, View, TouchableOpacity, TextInput, Modal } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Globalcssone } from './Globalcssone';
import { useNavigation } from '@react-navigation/native';

const Carotp = () => {
  const navigation = useNavigation();
  const [otp, setOtp] = useState('');
  const [isOtpModalVisible, setOtpModalVisible] = useState(false);
  //-------------------to generate random otp numbers-------------------------
  const generateOTP = (length) => {
    const digits = '0123456789';
    let OTP = '';
    for (let i = 0; i < length; i++) {
      OTP += digits[Math.floor(Math.random() * 10)]+"    ";
    }
    return OTP;
  };

  const handleResendOTP = () => {
    const newOTP = generateOTP(6); 
    setOtp(newOTP);//-----------new otp will not be generated 
    setOtpModalVisible(true); //-----------modal box for new generated otp will not be visible
  };

  const toggleOtpModal = () => {
    setOtpModalVisible(!isOtpModalVisible);//------------used to close the modal box
  };
// --------------------defaultly it will provide otp-------------------
  useEffect(() => {
    const newOTP = generateOTP(6);
    setOtp(newOTP);
    setOtpModalVisible(true); 
  }, []);
// ------------------for navigation purpose---------------------
  const handleConfirm = () => {
    navigation.navigate('carbook');
  };

  return (
    <View style={Globalcssone.otp_container}>
      {/* ---------------view one----------------- */}
      <View style={Globalcssone.crp_viewone}>
        <TouchableOpacity style={Globalcssone.otp_voto} onPress={() => { navigation.navigate('transaction') }}>
          <FontAwesome name="angle-left" style={Globalcssone.crp_la} />
        </TouchableOpacity>
        <Text style={Globalcssone.crp_vot}>Payment</Text>
      </View>

      {/* -------------------view two-------------------- */}

      <View style={Globalcssone.otp_viewtwo}>
        <Text style={Globalcssone.otp_twotext}>OTP Verification</Text>
        <TouchableOpacity style={Globalcssone.otp_textinput} onPress={toggleOtpModal}>
          <Text style={Globalcssone.otp_text}>{otp }</Text>
        </TouchableOpacity>
        <Text style={Globalcssone.otp_receive}>Didn't receive OTP? <Text style={Globalcssone.otp_resend} onPress={handleResendOTP}>Resend</Text></Text>

      </View>
      {/* //------------------last tab--------------- */}
      <View style={Globalcssone.otp_last}>
        <TouchableOpacity style={Globalcssone.otp_confirm} onPress={handleConfirm}>
          <Text style={Globalcssone.otp_lasttext}>Confirm</Text>
        </TouchableOpacity>
      </View>
      
      {/* ---------------Modal to display OTP-------------------------- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isOtpModalVisible}
        onRequestClose={() => {
          toggleOtpModal();
        }}
      >
        <View style={Globalcssone.otp_centeredView}>
          <View style={Globalcssone.otp_modalView}>
            <Text style={Globalcssone.otp_modalText}>Generated OTP:</Text>
            <Text style={Globalcssone.otp_modalText}>{otp}</Text>
            <TouchableOpacity
              style={Globalcssone.otp_openButton }
              onPress={toggleOtpModal}
            >
              <Text style={Globalcssone.otp_textStyle}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <StatusBar />
    </View>
  );
};

export default Carotp;

const styles = StyleSheet.create({

});
