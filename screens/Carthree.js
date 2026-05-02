import { StyleSheet, Text, View ,Image,TouchableOpacity} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Globalcssone } from './Globalcssone';
import  Icon  from 'react-native-vector-icons/FontAwesome5'


const Carthree = () => {
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.co_container}>
      <Image source={require('../assets/images/carthree.jpg')} style={Globalcssone.cth_carrentone} />
      <Text style={Globalcssone.co_carrenttext_one}>Pick your car and start your</Text>
      <Text style={Globalcssone.co_carrenttext_four}>journey</Text>
      <Text style={Globalcssone.co_carrenttext_two}>Ready to hit the road? Book now and embark on</Text>
      <Text style={Globalcssone.co_carrenttext_two}>your next adventure with confidence!!</Text>

      <View style={Globalcssone.co_viewone}>
        <Icon name="circle" style={Globalcssone.co_icon2} onPress={()=>{navigation.navigate('')}} />
        <Icon name="circle" style={Globalcssone.co_icon2} onPress={()=>{navigation.navigate('')}} />
        <Icon name="circle" style={Globalcssone.ct_icon1} onPress={()=>{navigation.navigate('')}} />
      </View>
      <View style={Globalcssone.co_viewtwo}>
        <Text style={Globalcssone.co_viewtwotext} onPress={()=>{navigation.navigate('carsignup')}}>Skip</Text>
        <TouchableOpacity style={Globalcssone.co_touch} onPress={()=>{navigation.navigate('carsignup')}}>
          <Text style={Globalcssone.co_touchtext} >Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Carthree

const styles = StyleSheet.create({})