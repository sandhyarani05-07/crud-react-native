import { StyleSheet, Text, View, Image,TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/FontAwesome5';


const Home = () => {
  return (
    <View style={{ backgroundColor: '#191919', alignItems: 'center', justifyContent: 'center', flex:1 }}>
      <Icon name="arrow-left" size={20} color="gray" style={{ position: 'absolute', top: 70, left: 30 }} />
      <Image style={styles.tinylogo} source={require('../assets/guitarone.png')} />
      <Text style={styles.text}>Your payment has been made</Text>
      <Text style={styles.textone}>Thank you for using  <Text style={styles.uberText}>Uber</Text></Text>
      <TouchableOpacity>
        <Text style={styles.button}>Done</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  tinylogo: {
    width: 320,
    height: 245,
    marginTop:100,
  },
  text:{
    fontSize:24,
    color:'#EDF6FF',
    marginTop:25,
    fontWeight:'700'
  },
  textone:{
    fontSize:24,
    color:'#EDF6FF', 
    marginTop:35,
    fontWeight:'700'
  },
  uberText:{
    fontWeight:'700',
    color:'#243af8',
  },
  button:{
    width:300,
   
    padding:13,
    textAlign:'center',
    marginTop:200,
    justifyContent:'center',
    color:'white',
    backgroundColor:'#292929',
    fontSize:20,


  }
 
});
