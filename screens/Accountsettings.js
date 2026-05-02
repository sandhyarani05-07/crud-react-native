import { StyleSheet, Text, View ,TouchableOpacity,Image, StatusBar} from 'react-native'
import React from 'react'
import { Globalcssone } from './Globalcssone'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
const Accountsettings = () => {
  return (
    
    <View style={Globalcssone.as_container}>
       <View style={Globalcssone.as_viewone}>
            <TouchableOpacity>
                <Image source={require('../assets/images/as_leftarrow.png')} style={Globalcssone.as_iconone}/>
            </TouchableOpacity>
            <Text style={Globalcssone.as_textone}>Payment</Text>  
        </View>
        <View style={Globalcssone.as_viewtwo} >
            <View style={Globalcssone.as_profileimage}>
            <Image source={require('../assets/images/as_profile.png')}  />

            </View>
            <View style={Globalcssone.as_viewtwotext}>
                <Text style={Globalcssone.as_viewtwotextone}>Dot Phasor</Text>
                <Text style={Globalcssone.as_viewtwotextone}>+91 81234 56789</Text>
            </View>
        </View>
        <Text style={Globalcssone.as_text}>Favourites</Text>
        <View style={Globalcssone.as_viewthree}>
            <View style={Globalcssone.as_viewthreeone}>
                <Image source={require('../assets/images/as_home.png')} />
                <Text  style={Globalcssone.as_viewthreeonetext}>Add Home</Text>
            </View>
            <View style={Globalcssone.as_viewthreeone}>
                <Image source={require('../assets/images/as_cart.png')} />
                <Text  style={Globalcssone.as_viewthreeonetext}>Add Work</Text>
            </View>
        </View>
        <Text style={Globalcssone.as_texttwo}>More Saved Places</Text>
        <View style={Globalcssone.as_viewfive}>
            <Text style={Globalcssone.as_fivetext}>Privacy</Text>
            <Text style={Globalcssone.as_fivetextone}>Manage the data you share with us</Text>
            <Text style={Globalcssone.as_fivetext}>Security</Text>
            <Text style={Globalcssone.as_fivetextone}>Controlyour account security with 2-step verification</Text>
            <Text style={Globalcssone.as_fivetext}>Sign Out</Text>
           
        </View>
        <StatusBar/>
    </View>
    
  )
}

export default Accountsettings

const styles = StyleSheet.create({})