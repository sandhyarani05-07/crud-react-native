// Globalcss.js

import React from 'react';
import { View, Text, Image,TouchableOpacity } from 'react-native';
import { Globalcssone } from '../screens/Globalcssone'; // Corrected import for Globalcssone
import { useNavigation } from '@react-navigation/native';

const Globalcss = () => {
    const navigation = useNavigation();
    return (
        <View style={Globalcssone.container}>
            
            <Text style={Globalcssone.textone} onPress={()=>{navigation.navigate('dothis')}}>DO THIS LATER</Text>
         
            <Text style={Globalcssone.texttwo}>Select your preferred payment method</Text>
            <View style={Globalcssone.viewtwo}>
                <View style={Globalcssone.paymentOption}>
                    <Image source={require('../assets/creditcard.png')} style={Globalcssone.image}  />
                    <Text style={Globalcssone.imagetext}>Credit or Debit Card</Text>

                </View>
                <View style={Globalcssone.paymentOption}>
                    <Image source={require('../assets/Paytm.png')} style={Globalcssone.image} />
                    <Text style={Globalcssone.imagetext}>Paytm</Text>
                </View>
                <View style={Globalcssone.paymentOption}>
                    <Image source={require('../assets/Cash.png')} style={Globalcssone.image} />
                    <Text style={Globalcssone.imagetext}>Cash</Text>
                </View>
            </View>
            <TouchableOpacity style={Globalcssone.button}>
                <Text style={Globalcssone.buttontext}>Next</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Globalcss;
