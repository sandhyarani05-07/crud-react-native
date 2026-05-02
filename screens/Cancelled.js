import { StyleSheet, Text, TouchableOpacity, View,Image } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Cancelled = () => {
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.crp_container}>
        {/*---------- Viewone ----------------- */}
      <View style={Globalcssone.crp_viewone}>
        <TouchableOpacity  style={Globalcssone.crp_voto}  onPress={()=>{navigation.navigate('carhome')}}>
        <FontAwesome name="angle-left" style={Globalcssone.crp_la}/>
        </TouchableOpacity>
        <Text style={Globalcssone.crp_vot}>Bookings</Text>
        
      </View>
      {/* --------------view two------------ */}

      <View style={Globalcssone.crb_viewtwo}>
        <TouchableOpacity>
        <Text style={Globalcssone.completed_viewtto}  onPress={()=>{navigation.navigate('crb')}}>Upcoming</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={Globalcssone.crb_viewtt} onPress={()=>{navigation.navigate('completed')}} >Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={Globalcssone.cancelled_viewtt} onPress={()=>{navigation.navigate('cancelled')}}>Cancelled</Text>
        </TouchableOpacity>
   
      </View>
      <View style={Globalcssone.cancelled_viewthree}>

      </View>

     
<View style={Globalcssone.completed_viewfour}>
    <Text style={Globalcssone.completed_viewfourtext}>No  cancelled bookings till now!</Text>
</View>



      {/* //--------------------------tabs view------------------- */}
      <View style={Globalcssone.crp_bottomtabs}>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="home" style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('carhome')}}/>
                  <Text style={Globalcssone.ch_bttext}>Home</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="calendar"  style={Globalcssone.crp_bticon} />
                  <Text style={Globalcssone.crp_bttext}>Bookings</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="message"  style={Globalcssone.ch_bticonthree} onPress={()=>{navigation.navigate('crm')}} />
                  <Text style={Globalcssone.ch_bttext}>message</Text>
              </View>
              <View  style={Globalcssone.ch_bthome} >
              <AntDesign name="user"  style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('crp')}} />

                  <Text style={Globalcssone.ch_bttext}>Profile</Text>
              </View>

            </View>
    </View>
  )
}

export default Cancelled





const styles = StyleSheet.create({})