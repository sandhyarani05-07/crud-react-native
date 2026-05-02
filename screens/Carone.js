import { StyleSheet, Text, View ,TouchableOpacity,Image} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Globalcssone } from './Globalcssone';
import  Icon  from 'react-native-vector-icons/FontAwesome5'


const Carone = () => {
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.co_container}>
      <Image source={require('../assets/images/carrentone.png')} style={Globalcssone.co_carrentone} />
      <Text style={Globalcssone.co_carrenttext_one}>Find  the perfect car for your </Text>
      <Text style={Globalcssone.co_carrenttext_four}>needs</Text>
      <Text style={Globalcssone.co_carrenttext_two}>Welcome to our car rental service! Explore our</Text>
      <Text style={Globalcssone.co_carrenttext_two}>range of vehicles tailored to your needs.</Text>

      <View style={Globalcssone.co_viewone}>
        <Icon name="circle" style={Globalcssone.co_icon1} onPress={()=>{navigation.navigate('')}} />
        <Icon name="circle" style={Globalcssone.co_icon2} onPress={()=>{navigation.navigate('')}} />
        <Icon name="circle" style={Globalcssone.co_icon2} onPress={()=>{navigation.navigate('')}} />
      </View>
      <View style={Globalcssone.co_viewtwo}>
        <Text style={Globalcssone.co_viewtwotext} onPress={()=>{navigation.navigate('carsignup')}}>Skip</Text>
        <TouchableOpacity style={Globalcssone.co_touch} onPress={()=>{navigation.navigate('cartwo')}}>
          <Text style={Globalcssone.co_touchtext} >Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Carone

const styles = StyleSheet.create({})















// import React, { useState, useRef } from 'react';
// import { View, TouchableOpacity, Animated, Image } from 'react-native';

// const Carone = () => {
//   const [isFloating, setIsFloating] = useState(false);
//   const animation = useRef(new Animated.Value(0)).current;

//   const startAnimation = () => {
//     setIsFloating(!isFloating);
//     Animated.timing(animation, {
//       toValue: isFloating ? 0 : 1,
//       duration: 300,
//       useNativeDriver: true,
//     }).start();
//   };

//   const buttonScale = animation.interpolate({
//     inputRange: [0, 0.5, 1],
//     outputRange: [1, 1.2, 1],
//   });

//   const buttonOpacity = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [1, 0.5],
//   });

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Animated.View
//         style={{
//           transform: [{ scale: buttonScale }],
//           opacity: 1,
//         }}>
//         <TouchableOpacity onPress={startAnimation}>
//           <View
//             style={{
              
//             }}>
//             <Image source={require('../assets/Add.png')} style={{ width: 60, height: 60 }} />
//           </View>
//         </TouchableOpacity>
//       </Animated.View>

//       {/* Additional images */}
//       {isFloating && (
//         <>
//           <Animated.Image
//             source={require('../assets/Expense.png')}
//             style={{
//               position: 'absolute',
//               top: 300, // Adjust the position as needed
//               left: 50,
//               opacity: animation,
//             }}
//           />
//           <Animated.Image
//             source={require('../assets/Income.png')}
//             style={{
//               position: 'absolute',
//               top: 300, // Adjust the position as needed
//               right: 50,
//               opacity: animation,
//             }}
//           />
//           <Animated.Image
//             source={require('../assets/transaction.png')}
//             style={{
//               position: 'absolute',
//               top: 200, // Adjust the position as needed
//               left: '42%',
//               opacity: animation,
//             }}
//           />
//         </>
//       )}
//     </View>
//   );
// };

// export default Carone;
