
import React, { useEffect } from 'react';
import { View, Text ,Image, StatusBar} from 'react-native';
import { Globalcssone } from '../screens/Globalcssone';
import { useNavigation } from '@react-navigation/native';
// import * as Font from 'expo-font';

const Carrent = () => {
    // useEffect(() => {
    //   loadCustomFonts();
    // }, []);
  
    // async function loadCustomFonts() {
    //   await Font.loadAsync({
    //     'NotoSans_Condensed-Black': require('../assets/fonts/NotoSans_Condensed-Black.ttf'),
    //   });
    // }
  
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.car_container} >
     <View style={Globalcssone.car_viewone}>
      <Image source={require('../assets/car.png')} style={Globalcssone.carimage} onPress={()=>{navigation.navigate('carone')}}/>
      </View>
      <Text style={Globalcssone.cartext} onPress={()=>{navigation.navigate('carone')}}>Rentwheelz</Text>
      <StatusBar/>
    </View>
  );
};

export default Carrent;
