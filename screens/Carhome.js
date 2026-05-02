import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, TextInput, Text, Image, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Globalcssone } from './Globalcssone';
import Carprofile from './Carprofile';
import Carbookings from './Carbookings';
import Carwhislist from './Carwhislist';
import Carfaqs from './Carfaqs';
import Carpolicy from './Carpolicy';
import Carsettings from './Carsettings';
import Carhelp from './Carhelp';
import Carrate from './Carrate';
import { EvilIcons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


const Carhome = () => {
  const navigation = useNavigation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showAllModels, setShowAllModels] = useState(false);
  const [location, setLocation] = useState('');

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const toggleShowAllModels = () => {
    setShowAllModels(!showAllModels);
  };

  const handleLocationChange = (value) => {
    setLocation(value);
  };

  const images = [
  { id: 1, source: require('../assets/images/suzikiswift.png'), text: 'Suzuki Swift', additionalContent: 'Additional content for Suzuki Swift', rating: 5  },
  { id: 2, source: require('../assets/images/bmwimage.png'), text: 'BMW', additionalContent: 'Additional content for Skoda', rating: 4 },
  { id: 3, source: require('../assets/images/toyotacorolla.png'), text: ' Toyota Corolla', additionalContent: 'Additional content for Suzuki Swift', rating: 4 },
  { id: 4, source: require('../assets/images/honda.png'), text: ' Honda', additionalContent: 'Additional content for Suzuki Swift', rating:  3},

];

const renderImageItem = ({ item }) => (
  
  <View style={Globalcssone.ch_imageContainer}>
  <TouchableOpacity onPress={() => navigation.navigate('cardetails')}>
    <Image source={item.source} style={Globalcssone.ch_image} /></TouchableOpacity>
    <View style={Globalcssone.ch_additionalContentContainer}>
      <Text style={Globalcssone.ch_imageText}>{item.text}</Text>
     
      <View style={Globalcssone.ch_ratingContainer}>
        {[...Array(item.rating)].map((_, index) => (
          <Icon key={index} name="star" style={Globalcssone.ch_ratings} />
        ))}
      </View>   
      <Text style={Globalcssone.ch_price}><FontAwesome name="rupee" size={15} color="#FF5722" />1500<Text  style={Globalcssone.ch_priceone} >/Day</Text></Text>
    </View>
  </View>

);


  return (
    <View style={Globalcssone.ch_container}>
      <View style={Globalcssone.ch_iconContainer}>
        <TouchableOpacity onPress={toggleDrawer}>
          <Icon name="bars" size={30} color={isDrawerOpen ? 'white' : '#313131'} style={Globalcssone.ch_baricon} />
        </TouchableOpacity>
        {!isDrawerOpen && (
          <View style={Globalcssone.ch_viewtw}>
            <View style={Globalcssone.ch_viewtwo}>
              <TouchableOpacity style={Globalcssone.ch_twotouch}>
                <EvilIcons name="location" style={Globalcssone.ch_location}/>
              </TouchableOpacity>
              <TextInput
                placeholder='Your Location'
                style={Globalcssone.ch_textinput}
                value={location}
                onChangeText={handleLocationChange}
              />
              <TouchableOpacity style={Globalcssone.ch_twotouch}>
                <MaterialCommunityIcons name="bell-badge-outline" style={Globalcssone.ch_bell}/>
              </TouchableOpacity>
            </View>

            <View style={Globalcssone.ch_viewthree}>
              <TouchableOpacity style={Globalcssone.ch_threetouch}>
                <AntDesign name="search1"  style={Globalcssone.ch_search} />
              </TouchableOpacity>
              <TextInput
                placeholder='Search'
                style={Globalcssone.ch_textinput}
              />
              <TouchableOpacity style={Globalcssone.ch_threetouch}>
                <Feather name="mic" style={Globalcssone.ch_mike}/>
              </TouchableOpacity>
            </View>

            <View style={Globalcssone.ch_viewfour}>
              <View  style={Globalcssone.ch_viewfourone}>
                <Text  style={Globalcssone.ch_viewfourtextone}>Top Brands</Text>
                <TouchableOpacity onPress={toggleShowAllModels}>
                  <Text style={Globalcssone.ch_viewfourtexttwo}>{showAllModels ? 'View less' : 'View all'}</Text>
                </TouchableOpacity>
              </View>
              <View style={Globalcssone.ch_viewfourtwo}>
                {showAllModels ? renderAllCarModels() : renderFirstFourCarModels()}
              </View>
            </View>
            
            {/* ---------- content for the FlatList-------------- */}
            <View style={Globalcssone.ch_flatlistContainer}>
              <Text style={Globalcssone.ch_flattext}>Recent Best Cars</Text>
              <FlatList
                data={images}
                renderItem={renderImageItem}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={Globalcssone.flatlistContent}
              />
            </View>

            {/* ---------------bottom tabs-------------------------- */}
            <View style={Globalcssone.ch_bottomtabs}>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="home" style={Globalcssone.ch_bticonhome} />
                  <Text style={Globalcssone.ch_bttexthome}>Home</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="calendar"  style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('crb')}} />
                  <Text style={Globalcssone.ch_bttext}>Bookings</Text>
              </View>
              <View  style={Globalcssone.ch_bthome}>
                  <Entypo name="message"  style={Globalcssone.ch_bticonthree}  onPress={()=>{navigation.navigate('crm')}} />
                  <Text style={Globalcssone.ch_bttext}>message</Text>
              </View>
              <View  style={Globalcssone.ch_bthome} >
              <AntDesign name="user"  style={Globalcssone.ch_bticon} onPress={()=>{navigation.navigate('crp')}} />

                  <Text style={Globalcssone.ch_bttext}>Profile</Text>
              </View>

            </View>
          </View>
        )}
      </View>
      {/* Drawer Content */}
      {isDrawerOpen && (
        <View style={Globalcssone.chdrawerContainer}>
          <Carprofile />
          <Carbookings />
          <Carwhislist />
          <Carfaqs />
          <Carpolicy />
          <Carsettings />
          <Carhelp />
          <Carrate />
        </View>
      )}
    </View>
  );
}

const renderFirstFourCarModels = () => {
  return (
    <>
      {/* Render the first 4 car models */}
      <View style={Globalcssone.ch_fourcars}>
        <View style={Globalcssone.ch_carmodel}>
          <Image source={require('../assets/images/merceds.png')} style={Globalcssone.ch_merceds} />
          <Text style={Globalcssone.ch_cartext}>Mercedes</Text>
        </View>
        <View style={Globalcssone.ch_carmodel}>
          <Image source={require('../assets/images/bmw.png')} style={Globalcssone.ch_merceds} />
          <Text style={Globalcssone.ch_cartext}>BMW</Text>
        </View>
        <View style={Globalcssone.ch_carmodel}>
          <Image source={require('../assets/images/audi.png')} style={Globalcssone.ch_merceds} />
          <Text style={Globalcssone.ch_cartext}>Audi</Text>
        </View>
        <View style={Globalcssone.ch_carmodel}>
          <Image source={require('../assets/images/nissan.png')} style={Globalcssone.ch_merceds} />
          <Text style={Globalcssone.ch_cartext}>Nissan</Text>
        </View>
      </View>
    </>
  );
};

const renderAllCarModels = () => {
  return (
    <>
      {/* Render all 8 car models */}
      <View style={Globalcssone.ch_viewless}>
        <View>
          {renderFirstFourCarModels()}
        </View>
        <View style={Globalcssone.ch_viewlessone}>
          <View style={Globalcssone.ch_carmodel}>
            <Image source={require('../assets/images/suziki.png')} style={Globalcssone.ch_merceds} />
            <Text style={Globalcssone.ch_cartext}>Suzuki</Text>
          </View>
          <View style={Globalcssone.ch_carmodel}>
            <Image source={require('../assets/images/toyato.png')} style={Globalcssone.ch_merceds} />
            <Text style={Globalcssone.ch_cartext}>Toyota</Text>
          </View>
          <View style={Globalcssone.ch_carmodel}>
            <Image source={require('../assets/images/Volkswagen.png')} style={Globalcssone.ch_merceds} />
            <Text style={Globalcssone.ch_cartext}>V-swagen</Text>
          </View>
          <View style={Globalcssone.ch_carmodel}>
            <Image source={require('../assets/images/skoda.png')} style={Globalcssone.ch_merceds} />
            <Text style={Globalcssone.ch_cartext}>Skoda</Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default Carhome;

const styles = StyleSheet.create({
  image: {
    width: '40%', 
    aspectRatio: 1,
    margin: '2.5%', 
  },
});

