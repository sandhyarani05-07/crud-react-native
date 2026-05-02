import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, TextInput, Switch,ImageBackground } from 'react-native';
import React, { useState } from 'react'; // Import useState hook
import Icon from 'react-native-vector-icons/FontAwesome5';

const Login = () => {
  const [isEnabled, setIsEnabled] = useState(false); // State for Switch component

  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState);
  };

  return (
<ImageBackground source={require('../assets/nature.jpg')} style={styles.background}>
      <View style={styles.container}>
      <Text style={styles.title}>Core Components</Text>
      <View style={styles.cont}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.description}>Below are some of the basic core components in React Native:</Text>
          <Text style={styles.item}>- View Component</Text>
          <Text style={styles.item}>- Text Component</Text>
          <Text style={styles.item}>- Button Component</Text>
          <Text style={styles.item}>- Image Component</Text>
          <Text style={styles.item}>- ScrollView Component</Text>
          <Text style={styles.item}>- TextInput Component</Text>
          <Text style={styles.item}>React Native provides a number of built-in Core Components ready for you to use in your app. You can find them all in the left sidebar (or menu above, if you are on a narrow screen). If you're not sure where to get started, take a look at the following categories.</Text>
          <Text style={styles.item}>You're not limited to the components and APIs bundled with React Native. React Native has a community of thousands of developers. If you're looking for a library that does something specific, please refer to this guide about finding libraries.</Text>
        </View>
      </ScrollView>
      </View>
      <Image style={styles.image} source={require('../assets/reactnativecomponentschema.png')} />
      <TextInput placeholder='Enter Your Full Name' style={styles.inputone} placeholderTextColor={'white'} />
      <TextInput placeholder='Enter Your Last Name' style={styles.inputtwo} placeholderTextColor={'white'} />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.btntext}>Register</Text>
      </TouchableOpacity>
      <Switch
        trackColor={{ false: "white", true: "#038495" }}
        thumbColor={isEnabled ? "#038495" : "white"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={toggleSwitch}
        value={isEnabled}
        marginTop={40}
      />
    </View>
    </ImageBackground>
    
  );
};

export default Login;

const styles = StyleSheet.create({
 background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    width:'100%',
    height:'100vh',
  },
  container: {
    flex: 1,
    // backgroundColor: '#1b1a1a',
    alignItems: 'center',
    
  },
  title: {
    marginTop: 50,
    fontSize: 28,
    color: '#006671',
    fontWeight: 'bold',
  },
  cont:{
    height:270,
  },
  scrollView: {
    backgroundColor: 'pink',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 10,
  },
  content: {
    padding: 20,
  },
  description: {
    color: '#989797',
    fontSize: 18,
    marginBottom: 15,
  },
  item: {
    color: 'gray',
    fontSize: 16,
    lineHeight: 24,
  },
  image: {
    width: '90%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  inputone: {
    width: '90%',
    height: 40,
    fontSize: 15,
    backgroundColor: '#989797',
    top: 0,
    paddingLeft: 10,
    borderRadius: 5,
  },
  inputtwo: {
    width: '90%',
    height: 40,
    fontSize: 15,
    backgroundColor: '#989797',
    top: 10,
    paddingLeft: 10,
    borderRadius: 5,
  },
  button: {
    top: 30,
    width: '50%',
    height: 40,
    backgroundColor: '#038495',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btntext: {
    fontSize: 18,
    color: 'white',
    fontWeight: '900',
    letterSpacing: 1,
  },
});
