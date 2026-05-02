import { StyleSheet, Text, TouchableOpacity, View,Image, ScrollView } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Crp = () => {
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.crp_container}>
        {/*---------- Viewone ----------------- */}
      <View style={Globalcssone.crp_viewone}>
        <TouchableOpacity  style={Globalcssone.crp_voto}  onPress={()=>{navigation.navigate('carhome')}}>
        <FontAwesome name="angle-left" style={Globalcssone.crp_la}/>
        </TouchableOpacity>
        <Text style={Globalcssone.crp_vot}>Profile</Text>
        <TouchableOpacity  style={Globalcssone.crp_voto}>
        <MaterialCommunityIcons name="pencil" style={Globalcssone.crp_pencil} />
        </TouchableOpacity>
      </View>
      <ScrollView>
      {/* --------------view two------------ */}
      <View style={Globalcssone.crp_viewtwo}>
        <TouchableOpacity style={Globalcssone.crp_pi}>
            <Image source={require('../assets/images/myprofile.jpg')} style={Globalcssone.crp_image}/>
        </TouchableOpacity>
        <Text style={Globalcssone.crp_vtt}>Y.Sandhyarani</Text>

      </View>

      {/* --------------view three------------ */}
      <View style={Globalcssone.crp_viewthree}>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
            <AntDesign name="user" style={Globalcssone.crp_vtp} />
            <Text style={Globalcssone.crp_vtpt} >Profile</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <AntDesign name="calendar" style={Globalcssone.crp_vtp} />
            <Text style={Globalcssone.crp_vtpt} >Bookings</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <AntDesign name="hearto" style={Globalcssone.crp_vtp}  />
            <Text style={Globalcssone.crp_vtpt} >Wishlist</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <MaterialCommunityIcons name="message-question-outline" style={Globalcssone.crp_vtp} />
            <Text style={Globalcssone.crp_vtpt} >FAQs</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <FontAwesome name="sticky-note-o"style={Globalcssone.crp_vtp} />
            <Text style={Globalcssone.crp_vtpt} >Policy</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <AntDesign name="setting"style={Globalcssone.crp_vtp} />
            <Text style={Globalcssone.crp_vtpt} >Settings</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <MaterialCommunityIcons name="message-alert" style={Globalcssone.crp_vtp}/>
            <Text style={Globalcssone.crp_vtpt} >Help and Support</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crp_vthto}>
        <AntDesign name="like2" style={Globalcssone.crp_vtp} />
            <Text style={Globalcssone.crp_vtpt} >Rate our app</Text>
            <FontAwesome name="angle-right"style={Globalcssone.crp_vtla}  />
        </TouchableOpacity>

      </View>
      </ScrollView>
      <View style={Globalcssone.crp_bottomtabs}>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="home" style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('carhome')}}/>
                  <Text style={Globalcssone.ch_bttext}>Home</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="calendar"  style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('crb')}}/>
                  <Text style={Globalcssone.ch_bttext}>Bookings</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="message"  style={Globalcssone.ch_bticonthree} onPress={()=>{navigation.navigate('crm')}} />
                  <Text style={Globalcssone.ch_bttext}>message</Text>
              </View>
              <View  style={Globalcssone.ch_bthome} >
              <AntDesign name="user"  style={Globalcssone.crp_bticon} onPress={()=>{navigation.navigate('crp')}} />

                  <Text style={Globalcssone.crp_bttext}>Profile</Text>
              </View>

            </View>
    </View>
  )
}

export default Crp

const styles = StyleSheet.create({})