import { StyleSheet, Text, TouchableOpacity, View,Image, ScrollView,Modal,Switch } from 'react-native'
import React,{useState} from 'react'
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


const Summary = () => {
    const navigation = useNavigation();
    const [isTermModalVisible, setIsTermModalVisible] = useState(false);
    const [isPersonalModalVisible, setPersonalModalVisible] = useState(false);
    const [istermswitchEnabled, settermswitchIsEnabled] = useState(false);
    const [ispersonalswitchEnabled, setpersonalswitchIsEnabled] = useState(false);
    const termsSwitch = () => settermswitchIsEnabled(previousState => !previousState);
    const personalSwitch = () => setpersonalswitchIsEnabled(previousState => !previousState);


    const termsandconditionsModal = () => {
        setIsTermModalVisible(!isTermModalVisible);
    };
    const personalinformationModal = () => {
        setPersonalModalVisible(!isPersonalModalVisible);
    };
  return (
    <View style={Globalcssone.summary_container}>
       {/*---------- Viewone ----------------- */}
       <View style={Globalcssone.crp_viewone}>
        <TouchableOpacity  style={Globalcssone.crp_voto}  onPress={()=>{navigation.navigate('dateandtime')}}>
        <FontAwesome name="angle-left" style={Globalcssone.crp_la}/>
        </TouchableOpacity>
        <Text style={Globalcssone.crp_vot}>Summary</Text>
        
      </View>
       {/* //-------------------view four------------------ */}
<ScrollView style={Globalcssone.summary_scroll}>
    <View style={Globalcssone.summary}>
       <View style={Globalcssone.summary_viewfour}>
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

            {/* //------------------------view five -------------------------- */}
            <View style={Globalcssone.crb_viewfive}>
                <View style={Globalcssone.crb_fiveone}>
                    <Text style={Globalcssone.crb_fiveonetext}>Delivary Location</Text>
                    <View style={Globalcssone.crb_fivetwo}>
                    <Text style={Globalcssone.crb_fivetwotext}>28/5, Trustpuram</Text>
                    <Text style={Globalcssone.crb_fivetwotext}>Kodambakkam,Chennai-24</Text>
                    </View>
                    
                </View>
                <View style={Globalcssone.summary_fiveone}>
                    <Text style={Globalcssone.crb_fiveonetextone}>Delivary Location</Text>
                    <View style={Globalcssone.crb_fivetwoone}>
                        <Text style={Globalcssone.crb_fivetwotext}>28/5, Trustpuram</Text>
                        <Text style={Globalcssone.crb_fivetwotext}>Kodambakkam,Chennai-24</Text>
                    </View> 
                                
                </View>
               <View style={Globalcssone.summary_renter}>
                <Text style={Globalcssone.summary_fiveonetextone}>Renter:<Text style={Globalcssone.crb_fivetwotext}>Prem Chand Y</Text></Text>
                <Text style={Globalcssone.crb_fiveonetextone}>Rent Type:<Text style={Globalcssone.crb_fivetwotext}>Self Driving</Text></Text>
                </View>      
            </View>
        </View>
        </View>
        {/* Modal for Terms & Conditions */}
        <Modal
                visible={isTermModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={termsandconditionsModal}
            >
                <View style={Globalcssone.summary_modalContainer}>
                    <View style={Globalcssone.summary_modalContent}>
                        <Text style={Globalcssone.summary_modalTitle}>Terms & Conditions</Text>
                        {/* Add your terms and conditions content here */}
                        <View style={Globalcssone.summary_modal_viewthree}>
                        <Switch
                            trackColor={{ false: '#DADADA', true: '#FF5722' }}
                            thumbColor={istermswitchEnabled ? '#FF5722' : '#DADADA'}
                            ios_backgroundColor="#DADADA"
                            onValueChange={termsSwitch}
                            value={istermswitchEnabled}
                        />
                            <TouchableOpacity>
                                <Text style={Globalcssone.summary_accept_text}>Accept & agree</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity onPress={termsandconditionsModal} style={Globalcssone.summary_closeButton}>
                            <Text style={Globalcssone.summary_closeButtonText}>Submit</Text>
                        </TouchableOpacity>
                    </View>
                </View>
        </Modal>
        <View style={Globalcssone.summary_terms}>
            <TouchableOpacity style={Globalcssone.summary_terms_to} onPress={termsandconditionsModal}>
                    <Text style={Globalcssone.summary_termstext}>Terms & Conditions</Text>
                    <FontAwesome name="angle-down" style={Globalcssone.summary_termsicon} />
            </TouchableOpacity>
        </View>
         {/* Modal for personal information */}
         <Modal
                visible={isPersonalModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={personalinformationModal}
            >
                <View style={Globalcssone.summary_modalContainer}>
                    <View style={Globalcssone.summary_modalContent}>
                        <Text style={Globalcssone.summary_modalTitle}>Personal Information & Doucment</Text>
                        {/* Add your terms and conditions content here */}
                        <View style={Globalcssone.summary_modal_viewthree}>
                        <Switch
                            trackColor={{ false: '#DADADA', true: '#FF5722' }}
                            thumbColor={ispersonalswitchEnabled ? '#FF5722' : '#DADADA'}
                            ios_backgroundColor="#DADADA"
                            onValueChange={personalSwitch}
                            value={ispersonalswitchEnabled}
                        />
                            <TouchableOpacity>
                                <Text style={Globalcssone.summary_accept_text}>submitted everything</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity onPress={personalinformationModal} style={Globalcssone.summary_closeButton}>
                            <Text style={Globalcssone.summary_closeButtonText}>ok</Text>
                        </TouchableOpacity>
                    </View>
                </View>
        </Modal>
        <View style={Globalcssone.summary_terms}>
        <TouchableOpacity style={Globalcssone.summary_terms_to} onPress={personalinformationModal}>
            <Text style={Globalcssone.summary_termstext}>Personal Information & Documents</Text>
            <FontAwesome name="angle-down" style={Globalcssone.summary_termsicon}/>
        </TouchableOpacity>
        </View>
        <View style={Globalcssone.summary_price}>
            <View style={Globalcssone.summary_pricebreakup}>
                <Text style={Globalcssone.summary_termstextone}>Price Breakup</Text>
                <FontAwesome name="angle-down" style={Globalcssone.summary_termsicon}/>
            </View>
            <View style={Globalcssone.summary_pricerent}>
                
                <View style={Globalcssone.summary_priceone}>
                    <Text style={Globalcssone.summary_pricetextone}>Car Rent Charges</Text>
                    <Text style={Globalcssone.summary_termstext}><FontAwesome name="rupee" style={Globalcssone.summary_rupee} />4,500</Text>
                
                </View>
                <View style={Globalcssone.summary_pricetwo}>
                    <Text style={Globalcssone.summary_pricetextone}>Fess & Taxes</Text>
                    <Text style={Globalcssone.summary_termstext}><FontAwesome name="rupee" style={Globalcssone.summary_rupee} />450</Text>
                
                </View>
                <View style={Globalcssone.summary_priceone}>
                    <Text style={Globalcssone.summary_pricetextone}>Total Amount</Text>
                    <Text style={Globalcssone.summary_termstext}><FontAwesome name="rupee" style={Globalcssone.summary_rupee} />4,950</Text>
                
                </View>
               
               
            </View>
           
          
           
        </View>
       
        </ScrollView>

        <View style={Globalcssone.summary_option}>
            <TouchableOpacity  style={Globalcssone.summary_option_to} onPress={()=>{navigation.navigate('transaction')}}>
                <Text style={Globalcssone.summary_lasttext}>Proceed to Pay</Text>
            </TouchableOpacity>
      
  </View>
    </View>
  )
}

export default Summary

const styles = StyleSheet.create({})