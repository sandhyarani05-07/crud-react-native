import { StyleSheet, Text, TouchableOpacity, View,Image } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Crb = () => {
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
        <Text style={Globalcssone.crb_viewtto}>Upcoming</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={Globalcssone.crb_viewtt} onPress={()=>{navigation.navigate('completed')}} >Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={Globalcssone.crb_viewtt} onPress={()=>{navigation.navigate('cancelled')}}>Cancelled</Text>
        </TouchableOpacity>
   
      </View>
      <View style={Globalcssone.crb_viewthree}>

      </View>

      {/* //-------------------view four------------------ */}

        <View style={Globalcssone.crb_viewfour}>
            <View style={Globalcssone.crb_vfci}>
                <Image source={require('../assets/images/suzikiswift.png')} style={Globalcssone.crb_vfss}/>
                <View style={Globalcssone.crb_vfo}>
                    <Text style={Globalcssone.crb_vfit}>Suziki Swift - 2017 model</Text>
                    <Text style={Globalcssone.crb_vftt}>
                    <FontAwesome name="rupee" style={Globalcssone.crb_vfri} />
                    1500/ <Text style={Globalcssone.crb_vfday}>Day</Text>
                    </Text>
                </View>
            </View>
            <View style={Globalcssone.crb_vfsd}>
                
                <Text style={Globalcssone.crb_vfsdto}>Starting Date  & Time</Text>
                <Text style={Globalcssone.crb_vfsdtt}>Apr 22 | 10:00 AM</Text>
            </View>
            <View style={Globalcssone.crb_vfsdone}>
                
                <Text style={Globalcssone.crb_vfsdto}>Ending Date  & Time</Text>
                <Text style={Globalcssone.crb_vfsdtt}>Apr 24 | 05:00 PM</Text>
            </View>
            <View style={Globalcssone.crb_border}>
                

            </View>

            {/* //------------------view five -------------------------- */}
            <View style={Globalcssone.crb_viewfive}>
            <View style={Globalcssone.crb_fiveone}>
                <Text style={Globalcssone.crb_fiveonetext}>Delivary Location</Text>
                <View style={Globalcssone.crb_fivetwo}>
                <Text style={Globalcssone.crb_fivetwotext}>28/5, Trustpuram</Text>
                <Text style={Globalcssone.crb_fivetwotext}>Kodambakkam,Chennai-24</Text>
                </View>
                
            </View>
            <View style={Globalcssone.crb_fiveone}>
                <Text style={Globalcssone.crb_fiveonetextone}>Delivary Location</Text>
                <View style={Globalcssone.crb_fivetwoone}>
                <Text style={Globalcssone.crb_fivetwotext}>28/5, Trustpuram</Text>
                <Text style={Globalcssone.crb_fivetwotext}>Kodambakkam,Chennai-24</Text>
                </View>
                
            </View>
            
        </View>
            


        </View>
     
        
        
        {/* //--------------------view six--------------------- */}


        <View style={Globalcssone.crb_viewsix}>
            <TouchableOpacity style={Globalcssone.crb_viewsixtouchone}>
                <Text style={Globalcssone.crb_viewsixtextone}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={Globalcssone.crb_viewsixtouch}>
                <Text style={Globalcssone.crb_viewsixtexttwo}>E-Ticket</Text>
            </TouchableOpacity>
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

export default Crb

const styles = StyleSheet.create({})