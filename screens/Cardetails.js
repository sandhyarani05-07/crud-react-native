import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View,Image, ScrollView,Linking ,Modal} from 'react-native';
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { EvilIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';

const Cardetails = () => {
    const navigation = useNavigation();
   
    const [isHeartActive, setIsHeartActive] = useState(false);
    const heartColorChange = () => {
        setIsHeartActive(!isHeartActive);
    };
    const [showFullDescription, setShowFullDescription] = useState(false);
    const showDescription = () => {
        setShowFullDescription(!showFullDescription);
    };
    const [showShareModal, setShowShareModal] = useState(false);
    const [selectedShareOption, setSelectedShareOption] = useState('');

    const toggleShareModal = () => {
        setShowShareModal(!showShareModal);
    };

    const shareVia = (option) => {
        setSelectedShareOption(option);
      
    };
    const makePhoneCall = () => {
        Linking.openURL('tel:+123456789'); 
       
    };
    const sendMessages = () => {
        Linking.openURL('sms:+123456789'); 
        
    };
  return (
    <View style={Globalcssone.crp_container}>
    {/*---------- Viewone ----------------- */}
        <View style={Globalcssone.crp_viewone}>
            <TouchableOpacity  style={Globalcssone.crp_voto}  onPress={()=>{navigation.navigate('carhome')}}>
            <FontAwesome name="angle-left" style={Globalcssone.crp_la}/>
            </TouchableOpacity>
            <Text style={Globalcssone.cd_vot}>Car Details</Text>
            <TouchableOpacity style={Globalcssone.cd_heart} onPress={heartColorChange}>
                <AntDesign name={isHeartActive ? "heart" : "hearto"} style={[Globalcssone.cd_heart_icon, isHeartActive ? { color: 'red' } : { color: 'black' }]} />
            </TouchableOpacity>
            <TouchableOpacity  style={Globalcssone.cd_heart}  onPress={toggleShareModal}  >
            {/* onPress={() => Linking.openURL('https://www.apple.com/in/store')} */}
                <Entypo name="share" style={Globalcssone.cd_heart_icon}/>
            </TouchableOpacity>
        </View>
        <Modal
                animationType="slide"
                transparent={true}
                visible={showShareModal}
                onRequestClose={toggleShareModal}
            >
                <View style={Globalcssone.cd_sharemodalContainer}>
                    <View style={Globalcssone.cd_sharemodalContent}>
                        <TouchableOpacity style={Globalcssone.cd_shareshareOption} onPress={() => Linking.openURL('https://web.telegram.org/a/')}>
                            <Text  style={Globalcssone.cd_sharemodalContenttext}> Telegram</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => Linking.openURL('https://web.whatsapp.com/')} style={Globalcssone.cd_shareshareOption}>
                            <Text style={Globalcssone.cd_sharemodalContenttext}> WhatsApp</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/?hl=en')} style={Globalcssone.cd_shareshareOption}>
                            <Text style={Globalcssone.cd_sharemodalContenttext}>Instagram</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={toggleShareModal} style={Globalcssone.cd_sharecancelButton}>
                            <Text style={Globalcssone.cd_sharemodalContenttext}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        {/* //--------------view two-------------------- */}
        <ScrollView style={Globalcssone.cd_scroll}>
            <View style={Globalcssone.cd_viewtwo}>
                <View style={Globalcssone.cd_imageview}>
                    <Image source={require('../assets/images/suzikiswift.png')} style={Globalcssone.cd_image}/>
                    
                </View>
            </View>
        {/* //------------------view three --------------------- */}


            <View style={Globalcssone.cd_viewthree}>
                <View style={Globalcssone.cd_row}>
                    <View style={Globalcssone.cd_threeone}>
                        <View>
                        <Text style={Globalcssone.cd_threeonetext}>Suziki Swift</Text>
                        <View style={Globalcssone.cd_threetwo}>
                            <FontAwesome name="star" style={Globalcssone.cd_threeicon} />
                            <FontAwesome name="star" style={Globalcssone.cd_threeicon} />
                            <FontAwesome name="star"   style={Globalcssone.cd_threeicon}/>
                            <FontAwesome name="star"  style={Globalcssone.cd_threeicon}/>
                            <FontAwesome name="star-half-empty" style={Globalcssone.cd_threeicon}/>
                            <Text style={Globalcssone.cd_threetext}>4.5</Text>
                        </View>
                        </View>
                        {/* <Text style={Globalcssone.cd_threelasttext}>Renter</Text> */}
                    </View>
                    <View style={Globalcssone.cd_threethree}>
                        <Text style={Globalcssone.cd_rupee}>
                            <FontAwesome name="rupee" style={Globalcssone.cd_rupeeicon} />1500/ 
                            <Text style={Globalcssone.cd_rupeetext}>Day</Text>
                        </Text>
                    </View>
                </View>
                {/* //---------------view four---------------------- */}
                <Text style={Globalcssone.cd_threelasttext}>Renter</Text>
                <View style={Globalcssone.cd_viewfour}>
            
                    <TouchableOpacity >
                        <Image source={require('../assets/images/chandu.jpeg')} style={Globalcssone.cd_chandu}/>
                    </TouchableOpacity>
                    <View style={Globalcssone.cd_prem}>
                        <Text style={Globalcssone.cd_premchand}>Prem Chand  Y</Text>
                        <Text style={Globalcssone.cd_locationtext}>
                            <EvilIcons name="location" style={Globalcssone.cd_location}  />
                            <Text>Chennai</Text>
                        </Text>
                    </View>
                    <View style={Globalcssone.cd_candm}>
                        <TouchableOpacity  style={Globalcssone.cd_candmtouch} onPress={makePhoneCall}>
                            <Ionicons name="call-outline"  style={Globalcssone.cd_call}  />
                        </TouchableOpacity>
                        <TouchableOpacity  style={Globalcssone.cd_candmtouch} onPress={sendMessages}>
                            <AntDesign name="message1"  style={Globalcssone.cd_call} />
                        </TouchableOpacity>

                    </View>
                </View>
                <View style={Globalcssone.cd_description}>
                <Text style={Globalcssone.cd_descriptiontext}>Description</Text>
                    <Text style={Globalcssone.cd_desc_text}>
                        The Suzuki Swift is a mid-size hatchback. It offers good space, fun to drive experience with its turbo petrol option, a good number of convenience and added safety features such as airbags
                        <TouchableOpacity onPress={showDescription} style={Globalcssone.cd_readmore_to}>
                        <Text style={Globalcssone.cd_readmore}>{showFullDescription ? '' : ' Read more'}</Text>
                        </TouchableOpacity>
                        {showFullDescription && (
                            <>
                                
                                <Text style={Globalcssone.cd_desc_text}>. Suzuki Swift is designed to thrill.</Text>
                               
                            </>
                        )}
                    </Text>
                   
                </View>
            </View>
        {/* //--------------------------tabs view--------------------------------- */}
        </ScrollView>
        <View style={Globalcssone.cd_last}>
            <TouchableOpacity style={Globalcssone.cd_rent_touch}  onPress={()=>{navigation.navigate('dateandtime')}}>
                <Text style={Globalcssone.otp_lasttext}>Rent Now</Text>
            </TouchableOpacity>
         </View>
    </View>
  );
};

const styles = StyleSheet.create({
 

});

export default Cardetails;
