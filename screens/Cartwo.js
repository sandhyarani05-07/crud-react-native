import { StyleSheet, Text, View ,Image,TouchableOpacity} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Globalcssone } from './Globalcssone';
import  Icon  from 'react-native-vector-icons/FontAwesome5'

const Cartwo = () => {
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.co_container}>
    <Image source={require('../assets/images/cartwo.png')} style={Globalcssone.ct_carrentone} />
    <Text style={Globalcssone.co_carrenttext_one}>Rent your favorite car quickly </Text>
    <Text style={Globalcssone.co_carrenttext_four}>and easily</Text>
    <Text style={Globalcssone.co_carrenttext_two}>You can quickly mark your favorite cars, making it</Text>
    <Text style={Globalcssone.co_carrenttext_two}>easier to find and rent them whenever you need.</Text>

    <View style={Globalcssone.co_viewone}>
      <Icon name="circle" style={Globalcssone.co_icon2} onPress={()=>{navigation.navigate('')}} />
      <Icon name="circle" style={Globalcssone.ct_icon1} onPress={()=>{navigation.navigate('')}} />
      <Icon name="circle" style={Globalcssone.co_icon2} onPress={()=>{navigation.navigate('')}} />
    </View>
    <View style={Globalcssone.co_viewtwo}>
      <Text style={Globalcssone.co_viewtwotext}  onPress={()=>{navigation.navigate('carsignup')}}>Skip</Text>
      <TouchableOpacity style={Globalcssone.co_touch} onPress={()=>{navigation.navigate('carthree')}}>
        <Text style={Globalcssone.co_touchtext} >Next</Text>
      </TouchableOpacity>
    </View>
  </View>
  )
}

export default Cartwo

const styles = StyleSheet.create({})