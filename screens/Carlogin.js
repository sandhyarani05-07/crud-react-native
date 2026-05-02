import { StyleSheet, Text, TouchableOpacity, View, Image, StatusBar, TextInput, Linking } from 'react-native'
import React, { useState } from 'react'
import { Globalcssone } from './Globalcssone'
import Icon from 'react-native-vector-icons/FontAwesome5'
import { useNavigation } from '@react-navigation/native';
import auth from '../screens/Firebasehelper';
import { createUserWithEmailAndPassword } from 'firebase/auth';


const Carsignup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();
  const handleNameChange = (text) => {
    setName(text);
  };

  const handleEmailChange = (text) => {
    setEmail(text);
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
  };
  const signupbutton = () => {
    createUserWithEmailAndPassword(auth, email, password).then(() => navigation.navigate("carsignup"))

  }
  return (
    <View style={Globalcssone.cs_container}>
      <Text style={Globalcssone.cs_textone}>Welcome Back!!</Text>
      <Text style={Globalcssone.cs_texttwo}>Signup to create a account</Text>
      <View style={Globalcssone.cs_viewone}>
        <TextInput
          
          placeholder="Name"
          value={name}
          onChangeText={(text) => handleNameChange(text)}
          style={Globalcssone.cs_textinputone} 
        />


        {/* <TextInput placeholder='Enter your mail address' style={Globalcssone.cs_textinputone} placeholderTextColor={'gray'} value='email' onChangeText={(text) => handleEmailChange(text)} /> */}

        <TextInput
         style={Globalcssone.cs_textinputone} 
          placeholder="Email"
          autoCapitalize='none'
          value={email}
          onChangeText={(text) => handleEmailChange(text)}
        />

        {/* <TextInput placeholder='Enter your password' style={Globalcssone.cs_textinputone} placeholderTextColor={'gray'} value='password' onChangeText={(text) => handlePasswordChange(text)} /> */}


        <TextInput
         style={Globalcssone.cs_textinputone} 
          placeholder="Password"
          autoCapitalize='none'
          value={password}
          onChangeText={(text) => handlePasswordChange(text)}
          secureTextEntry={true}
        />
        <TouchableOpacity style={Globalcssone.cs_touch} onPress={signupbutton}>
          <Text style={Globalcssone.cs_touchtext} >Signup</Text>
        </TouchableOpacity>
      </View>
      <View style={Globalcssone.cs_viewtwo}>
        <View style={Globalcssone.cs_viewthree}></View>
        <Text style={Globalcssone.cs_viewtwotext}>Or</Text>
        <View style={Globalcssone.cs_viewfour}></View>
      </View>
      <View style={Globalcssone.cs_viewfive}>
        <TouchableOpacity style={Globalcssone.cs_viewfivetouch} onPress={() => Linking.openURL('https://www.facebook.com/')}>
          <Icon name="facebook-f" style={Globalcssone.cs_iconone} />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.cs_viewfivetouch} onPress={() => Linking.openURL('https://support.google.com/accounts/answer/27441?hl=en')}>
          <Image source={require('../assets/images/google.png')} style={Globalcssone.cs_icontwo} />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.cs_viewfivetouch} onPress={() => Linking.openURL('https://www.apple.com/in/store')}>
          <Icon name="apple" style={Globalcssone.cs_iconthree} />
        </TouchableOpacity>
      </View>
      <Text style={Globalcssone.cs_lasttext}>Already have an account?
        <TouchableOpacity style={Globalcssone.cs_lasttouch} onPress={() => { navigation.navigate('carsignup') }}>
          <Text style={Globalcssone.cs_lasttouchtext}>Login</Text>
        </TouchableOpacity>
      </Text>
      <StatusBar />
    </View>
  )
}

export default Carsignup

const styles = StyleSheet.create({})







