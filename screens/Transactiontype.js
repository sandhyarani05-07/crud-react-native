import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView, StatusBar,Modal,Switch } from 'react-native'
import React, {useState}from 'react'
import { Globalcssone } from './Globalcssone'
import { FontAwesome } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';


const Transactiontype = () => {
     const navigation = useNavigation();
     const [selectedValue, setSelectedValue] = useState(null); 
     const [isTermModalVisible, setIsTermModalVisible] = useState(false);
     const [istermswitchEnabled, settermswitchIsEnabled] = useState(false);
     const termsSwitch = () => settermswitchIsEnabled(previousState => !previousState);
     const [isPersonalModalVisible, setPersonalModalVisible] = useState(false);
     const [ispersonalswitchEnabled, setpersonalswitchIsEnabled] = useState(false);  
     const personalSwitch = () => setpersonalswitchIsEnabled(previousState => !previousState);
     const termsandconditionsModal = () => {
        setIsTermModalVisible(!isTermModalVisible);
    };
    const personalinformationModal = () => {
        setPersonalModalVisible(!isPersonalModalVisible);
    };
    return (
        <View style={Globalcssone.trans_container}>
            {/* ---------------view one--------------------- */}
            <View style={Globalcssone.crp_viewone}>
                <TouchableOpacity style={Globalcssone.otp_voto} onPress={() => { navigation.navigate('summary') }}>
                    <FontAwesome name="angle-left" style={Globalcssone.crp_la} />
                </TouchableOpacity>
                <Text style={Globalcssone.crp_vot}>Payment Options</Text>
            </View>
            {/* ---------------------------view two-------------------- */}
            <View style={Globalcssone.trans_viewtwo}>
                <Text style={Globalcssone.trans_pp}>Preferred Payment</Text>
                <View style={Globalcssone.trans_viewtwoone}>
                    <TouchableOpacity style={Globalcssone.trans_vttouch}>
                        <FontAwesome name="cc-visa" style={Globalcssone.trans_visa} />
                        <Text style={Globalcssone.trans_hdfc}>HDFC Bank <Text style={Globalcssone.trans_star}>****  ****  **** </Text>3486</Text>
                        <Ionicons name="radio-button-on" style={Globalcssone.trans_radio} />
                    </TouchableOpacity>
                </View>
            </View>
            {/* --------------------view three----------------- */}
            <View style={Globalcssone.trans_viewthree}>
                <Text style={Globalcssone.trans_pp}>Pay by any UPI app</Text>
                <View style={Globalcssone.trans_viewthreeone}>
                    <TouchableOpacity style={Globalcssone.trans_vthreetouch}>
                        <FontAwesome5 name="google-pay" style={Globalcssone.trans_visa} />
                        <Text style={Globalcssone.trans_hdfc}>Google Pay </Text>
                        <Ionicons name="radio-button-off" style={Globalcssone.trans_radio} />
                    </TouchableOpacity>
                    <View style={Globalcssone.trans_break}></View>
                    <TouchableOpacity style={Globalcssone.trans_vthreetouch}>
                        <FontAwesome name="cc-visa" style={Globalcssone.trans_visa} />
                        <Text style={Globalcssone.trans_hdfc}>Visa</Text>
                        <Ionicons name="radio-button-off" style={Globalcssone.trans_radio} />
                    </TouchableOpacity>
                    <View style={Globalcssone.trans_break}></View>
                    <TouchableOpacity style={Globalcssone.trans_vthreetouch}>
                        <FontAwesome name="cc-paypal" style={Globalcssone.trans_paypal} />
                        <Text style={Globalcssone.trans_hdfc}>Paypal</Text>
                        <Ionicons name="radio-button-off" style={Globalcssone.trans_radio} />
                    </TouchableOpacity>

                    {/* ----------------------------------modal for add new upi id------------------------------ */}
                    <Modal
                        visible={isTermModalVisible}
                        animationType="slide"
                        transparent={true}
                        onRequestClose={termsandconditionsModal}
                    >
                        <View style={Globalcssone.summary_modalContainer}>
                            <View style={Globalcssone.summary_modalContent}>
                                <Text style={Globalcssone.summary_modalTitle}>Add new UPI ID</Text>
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
                                        <Text style={Globalcssone.summary_accept_text}>Added</Text>
                                    </TouchableOpacity>
                                </View>
                                <TouchableOpacity onPress={termsandconditionsModal} style={Globalcssone.summary_closeButton}>
                                    <Text style={Globalcssone.summary_closeButtonText}>Ok</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>
                    <View style={Globalcssone.trans_break}></View>
                    <TouchableOpacity style={Globalcssone.trans_vthreetouch} onPress={termsandconditionsModal}>
                        <Entypo name="plus" style={Globalcssone.trans_plus} />
                        <Text style={Globalcssone.trans_upi}>Add New UPI ID</Text>


                    </TouchableOpacity>


                </View>
            </View>
            {/* ----------------------view four--------------- */}
            <View style={Globalcssone.trans_viewfour}>
                <Text style={Globalcssone.trans_pp}>Credit & Debit Cards</Text>
              {/* --------------------add new card model----------------------------- */}
            {/* Modal for personal information */}
         <Modal
                visible={isPersonalModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={personalinformationModal}
            >
                <View style={Globalcssone.summary_modalContainer}>
                    <View style={Globalcssone.summary_modalContent}>
                        <Text style={Globalcssone.summary_modalTitle}>Add New Card</Text>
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
                <View style={Globalcssone.trans_viewtwoone}>
                    <TouchableOpacity style={Globalcssone.trans_vttouch} onPress={personalinformationModal}>
                        <Entypo name="plus" style={Globalcssone.trans_plus} />
                        <Text style={Globalcssone.trans_upi}>Add New Card</Text>
                    </TouchableOpacity>
                </View>
            </View>
            {/* -------------------------view five----------------------- */}
            <View style={Globalcssone.trans_last}>
                <TouchableOpacity style={Globalcssone.otp_confirm} onPress={() => { navigation.navigate('carotp') }}>
                    <Text style={Globalcssone.otp_lasttext}>Proceed to Pay</Text>
                </TouchableOpacity>
            </View>
            <StatusBar />
        </View>
    )
}
export default Transactiontype
const styles = StyleSheet.create({})