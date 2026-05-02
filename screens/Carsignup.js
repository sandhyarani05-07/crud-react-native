import { StyleSheet, Text, TouchableOpacity, View ,Image, StatusBar, TextInput,Linking} from 'react-native'
import React ,{useState}from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { useNavigation } from '@react-navigation/native';
import auth from './Firebasehelper';
import { signInWithEmailAndPassword } from 'firebase/auth';



const Carlogin = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  
    const handleEmailChange = (text) => {
      setEmail(text);
    };
  
    const handlePasswordChange = (text) => {
        setPassword(text);
    };
    const Loginbutton=()=>{
        signInWithEmailAndPassword(auth,email,password).then(()=>navigation.navigate("carhome"))
    }
  return (
    <View style={Globalcssone.cs_container}>
      <Text style={Globalcssone.cs_textone}>Welcome Back!!</Text>
      <Text style={Globalcssone.cs_texttwo}>Login into your account</Text>
      <View style={Globalcssone.cs_viewone}>
        {/* <TextInput placeholder='Enter your mail address' style={Globalcssone.cs_textinputone} placeholderTextColor={'gray'}/> */}
        {/* <TextInput placeholder='Enter your password' style={Globalcssone.cs_textinputone} placeholderTextColor={'gray'} /> */}
        <TextInput
         style={Globalcssone.cs_textinputone} 
          placeholder="Email"
          autoCapitalize='none'
          value={email}
          onChangeText={(text) => handleEmailChange(text)}
        />
         <TextInput
         style={Globalcssone.cs_textinputone} 
          placeholder="Password"
          autoCapitalize='none'
          value={password}
          onChangeText={(text) => handlePasswordChange(text)}
          secureTextEntry={true}
        />
        <Text style={Globalcssone.cs_texthree}>Forgot password?</Text>
        <TouchableOpacity style={Globalcssone.cs_touch} onPress={Loginbutton} >
          <Text style={Globalcssone.cs_touchtext}>Login</Text>
        </TouchableOpacity>
      </View>
      <View style={Globalcssone.cs_viewtwo}>
        <View style={Globalcssone.cs_viewthree}></View>
        <Text style={Globalcssone.cs_viewtwotext}>Or</Text>
        <View style={Globalcssone.cs_viewfour}></View>
      </View>
      <View style={Globalcssone.cs_viewfive}>
        <TouchableOpacity  style={Globalcssone.cs_viewfivetouch}>
          <Icon name="facebook-f" style={Globalcssone.cs_iconone } onPress={()=>Linking.openURL('https://www.facebook.com/')} />
        </TouchableOpacity>
        <TouchableOpacity  style={Globalcssone.cs_viewfivetouch}  onPress={()=>Linking.openURL('https://support.google.com/accounts/answer/27441?hl=en')}>
       <Image source={require('../assets/images/google.png')} style={Globalcssone.cs_icontwo} />
        </TouchableOpacity>
        <TouchableOpacity  style={Globalcssone.cs_viewfivetouch}>
        <Icon name="apple"  style={Globalcssone.cs_iconthree}  onPress={()=>Linking.openURL('https://www.apple.com/in/store')} />
        </TouchableOpacity>
      </View>
      <Text style={Globalcssone.cs_lasttext}>Don't have an account? 
        <TouchableOpacity style={Globalcssone.cs_lasttouch}  onPress={()=>{navigation.navigate('carlogin')}}>
          <Text style={Globalcssone.cs_lasttouchtext}>Signup</Text>
        </TouchableOpacity>
      </Text>
      <StatusBar/>
    </View>
  )
}

export default Carlogin

const styles = StyleSheet.create({})









// import React, { useState } from 'react';
// import { StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native';
// import { Globalcssone } from './Globalcssone';
// import { FontAwesome5 } from '@expo/vector-icons';
// import { Picker } from '@react-native-picker/picker'; // Import Picker from @react-native-picker/picker

// const Carsignup = () => {
//   const [isBoxVisible, setIsBoxVisible] = useState(false);
//   const [selectedOption, setSelectedOption] = useState('');

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity
//         style={Globalcssone.cs_touch}
//         onPress={() => setIsBoxVisible(!isBoxVisible)}
//       >
//         <Text style={Globalcssone.cs_touchtext}>Next</Text>
//       </TouchableOpacity>

//       {isBoxVisible && (
//         <View style={styles.floatingBox}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter something..."
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Enter something else..."
//           />
//           <Picker
//             selectedValue={selectedOption}
//             onValueChange={(itemValue, itemIndex) => setSelectedOption(itemValue)}
//             style={styles.picker}
//           >
//             <Picker.Item label="Option 1" value="option1" />
//             <Picker.Item label="Option 2" value="option2" />
//             <Picker.Item label="Option 3" value="option3" />
//           </Picker>
//           <TouchableOpacity
//             style={[styles.closeButton, { top: -15, right: -15 }]} // Adjust position for close button
//             onPress={() => setIsBoxVisible(false)}
//           >
//             <FontAwesome5 name="times" size={20} color="black" />
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     // marginTop: 50, // Adjust margin as needed
//     // top:50,
//   },
//   nextButton: {
//     // marginTop:650,
//     zIndex: 1, // Ensure button is above floating box
//     top:'70%',
//   },
//   floatingBox: {
    
//     width:'100%',
//     height:'41%',
//     position: 'absolute',
//     top: 470,
//     backgroundColor: 'white',
//   borderTopLeftRadius:30,
//   borderTopRightRadius:30,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     elevation: 5, // Add elevation for shadow effect (Android only)
//   },
//   input: {
//     top:'12%',
//     width: '100%',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 10,
//     marginBottom: 10,
//     borderRadius: 16,
//   },
//   picker: {
//     top:'12%',
//     width: '100%',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 16,
//   },
//   closeButton: {
//     position: 'absolute',
//     backgroundColor: 'transparent', 
//     zIndex: 2, 
//     padding: 5,
//     borderRadius: 15,
//   },
// });

// export default Carsignup;
