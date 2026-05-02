import { StyleSheet, Text, View,Image, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import  Icon  from 'react-native-vector-icons/FontAwesome5'
import { Globalcssone } from '../screens/Globalcssone'; 
import { useNavigation } from '@react-navigation/native';


const Dothislater = () => {
    const navigation = useNavigation();
  return (
    <View style={Globalcssone.dtl_container}>
    {/* Fixed header */}
    <View style={Globalcssone.dtl_viewone}>
        <TouchableOpacity>
            <Icon name="arrow-left" style={Globalcssone.dtl_iconone} onPress={()=>{navigation.navigate('globalcss')}} />
        </TouchableOpacity>
      <Text style={Globalcssone.dtl_textone}>Payment</Text>  
    </View>

    {/* Scrollable content */}
    <ScrollView style={Globalcssone.dtl_scrollview}>
      {/* Content inside ScrollView */}
      <View style={Globalcssone.dtl_viewtwo}>
        <TouchableOpacity>
            <Text style={Globalcssone.dtl_viewtwo_textone}>Add Payment Method</Text>
        </TouchableOpacity>
        <Text style={Globalcssone.dtl_viewtwo_texttwo}>Ride Profiles</Text>
        <View style={Globalcssone.dtl_personal}>
          <Image source={require('../assets/personal.png')} style={Globalcssone.dtl_imageone} />
          <Text style={Globalcssone.dtl_personaltext}>Paytm</Text>
        </View>
        <View style={Globalcssone.dtl_personal}>
          <Image source={require('../assets/business.png')} style={Globalcssone.dtl_imageone} />
          <View style={Globalcssone.dtl_business_text}>
            <TouchableOpacity>
            <Text style={Globalcssone.dtl_businesstextone}>Start using Uber for business</Text>
            </TouchableOpacity>
            <Text style={Globalcssone.dtl_businesstext_two}>Turn on business travel features</Text>
          </View>
        </View>
      </View>
      <View style={Globalcssone.dtl_viewtwo}>
        <Text style={Globalcssone.dtl_viewtwo_texttwo}>Promotions</Text>
        <View style={Globalcssone.dtl_personal}>
          <Image source={require('../assets/promotions.png')} style={Globalcssone.dtl_promotionsimage} />                
          <Text style={Globalcssone.dtl_personaltext}>Promotions</Text>         
        </View>
        <View>
            <TouchableOpacity>
          <Text style={Globalcssone.dtl_promotions_text}>Add Promo Code</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={Globalcssone.dtl_viewvouchers}>
        <Text style={Globalcssone.dtl_viewtwo_texttwo}>Vouchers</Text>
        <View style={Globalcssone.dtl_personal}>
          <Image source={require('../assets/vouchers.png')} style={Globalcssone.dtl_promotionsimage} />                
          <Text style={Globalcssone.dtl_personaltext}>Vouchers</Text>         
        </View>
        <View>
            <TouchableOpacity>
          <Text style={Globalcssone.dtl_vouchers_text}>Add Voucher Code</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  </View>
 
  )
}
export default Dothislater


// import React from 'react';
// import { StyleSheet, View } from 'react-native';
// import MapView, { Marker } from 'react-native-maps';

// const App = () => {
//   return (
//     <View style={styles.container}>
//       <MapView
//         style={styles.map}
//         initialRegion={{
//           latitude: 37.78825,
//           longitude: -122.4324,
//           latitudeDelta: 0.0922,
//           longitudeDelta: 0.0421,
//         }}
//       >
//         <Marker
//           coordinate={{ latitude: 37.78825, longitude: -122.4324 }}
//           title="Marker Title"
//           description="Marker Description"
//         />
//       </MapView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     ...StyleSheet.absoluteFillObject,
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   map: {
//     ...StyleSheet.absoluteFillObject,
//   },
// });

// export default App;
