import { StyleSheet, Text, TouchableOpacity, View,Image, ScrollView } from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { TextInput } from 'react-native';
import { EvilIcons } from '@expo/vector-icons';
import { FontAwesome6 } from '@expo/vector-icons';

const Crm = () => {
    const navigation = useNavigation();

  return (
    <View style={Globalcssone.crp_container}>
        {/*---------- Viewone ----------------- */}
      <View style={Globalcssone.crp_viewone}>
        <TouchableOpacity  style={Globalcssone.crp_voto}  onPress={()=>{navigation.navigate('carhome')}}>
        <FontAwesome name="angle-left" style={Globalcssone.crp_la}/>
        </TouchableOpacity>
        <Text style={Globalcssone.crp_vot}>Messages</Text>
        <TouchableOpacity  style={Globalcssone.crp_voto}>
        <Feather name="more-vertical" style={Globalcssone.crp_pencil} />
        </TouchableOpacity>
      </View>
      {/* --------------view two------------ */}
      <View style={Globalcssone.crm_viewtwo}>
         <EvilIcons name="search" style={Globalcssone.crm_search} />
        <TextInput style={Globalcssone.crm_vtti} placeholder='Search your chats and messages'>
        </TextInput>
      </View>

      {/* --------------view three------------ */}
      <ScrollView>
      <View style={Globalcssone.crm_viewthree}>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/wione.jpg')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Sandhya</Text>
                    <Text style={Globalcssone.crm_message}>
                        <FontAwesome6 name="check-double" style={Globalcssone.crm_coicon} />
                        <Text style={Globalcssone.crm_you} >You:</Text>Hii sandhya , how are doing?
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_message}>09:35 PM</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/withree.png')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Prem Chand</Text>
                    <Text style={Globalcssone.crm_message}>
                      Perfect , will check and let you know
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_message}>08:55 PM</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/witwo.jpg')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Arjun </Text>
                    <Text style={Globalcssone.crm_message}>
                        <FontAwesome6 name="check-double" style={Globalcssone.crm_coicon} />
                        <Text style={Globalcssone.crm_you} >You:</Text>Thank you so much
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_messages}>01:29 PM</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/wifive.jpg')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Santosh</Text>
                    <Text style={Globalcssone.crm_message}>
                       Hii santosh , thank you so much.
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_messagess}>Yesterday</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/wifour.jpg')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Mokshagna</Text>
                    <Text style={Globalcssone.crm_message}>
                        <FontAwesome6 name="check-double" style={Globalcssone.crm_coicono} />
                        <Text style={Globalcssone.crm_you} >You:</Text>Hii Mokshagna,how are doing
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_message}>22/04/24</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/wiseven.jpg')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Rahul Yandapalli</Text>
                    <Text style={Globalcssone.crm_message}>
                        <FontAwesome6 name="check-double" style={Globalcssone.crm_coicon} />
                        <Text style={Globalcssone.crm_you} >You:</Text>Hii rahul,what's your plan now
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_message}>20/04/24</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={Globalcssone.crm_touch}>
            <View style={Globalcssone.crm_chatone}>
                <Image source={require('../assets/images/wisix.jpg')} style={Globalcssone.crm_wione} />
                <View style={Globalcssone.crm_covt}>
                    <Text style={Globalcssone.crm_nameone}>Rohanshi</Text>
                    <Text style={Globalcssone.crm_message}>
                      Thank you so much for your reviews.
                    </Text>           
                </View>
                <Text  style={Globalcssone.crm_message}>15/04/24</Text>
            </View>
        </TouchableOpacity>

      </View>
      </ScrollView>

      {/* //--------------------------tabs-------------------------------- */}
      <View style={Globalcssone.crp_bottomtabs}>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="home" style={Globalcssone.ch_bticon}  onPress={()=>{navigation.navigate('carhome')}}/>
                  <Text style={Globalcssone.ch_bttext}>Home</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="calendar"  style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('crb')}} />
                  <Text style={Globalcssone.ch_bttext}>Bookings</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="message"  style={Globalcssone.crp_bticon} />
                  <Text style={Globalcssone.crp_bttext}>message</Text>
              </View>
              <View  style={Globalcssone.ch_bthome} >
              <AntDesign name="user"  style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('crp')}} />

                  <Text style={Globalcssone.ch_bttext}>Profile</Text>
              </View>

            </View>
    </View>
  )
}

export default Crm

const styles = StyleSheet.create({})