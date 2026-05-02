import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native'
import Home from './screens/Home';
import Login from './screens/Login';
import Globalcss from './screens/Globalcss';
import Dothislater from './screens/Dothislater';
import Carrent from './screens/Carrent';
import Carone from './screens/Carone';
import Cartwo from './screens/Cartwo';
import Carthree from './screens/Carthree';
import Carsignup from './screens/Carsignup';
import Accountsettings from './screens/Accountsettings';
import Carlogin from './screens/Carlogin';
import Carhome from './screens/Carhome';
import Carprofile from './screens/Carprofile';
import Carbookings from './screens/Carbookings';
import Carwhislist from './screens/Carwhislist';
import Carfaqs from './screens/Carfaqs';
import Crp from './screens/Crp';
import Crm from './screens/Crm';
import Crb from './screens/Crb';
import Cardetails from './screens/Cardetails';
import Carbooking from './screens/Carbooking';
import Carotp from './screens/Carotp';
import Paymentoptions from './screens/Paymentoptions';
import Summary from './screens/Summary';
import Transactiontype from './screens/Transactiontype';
import Cardateandtime from './screens/Cardateandtime';
import Completed from './screens/Completed';
import Cancelled from './screens/Cancelled';

const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='cardetails'>
        <Stack.Screen name='home' component={Home} options={{ headerShown: false }} />
        <Stack.Screen name='login' component={Login} options={{ headerShown: false }} />
        <Stack.Screen name='globalcss' component={Globalcss} options={{ headerShown: false }} />
        <Stack.Screen name='dothis' component={Dothislater} options={{ headerShown: false }} />
        <Stack.Screen name='carrent' component={Carrent} options={{ headerShown: false }} />
        <Stack.Screen name='carone' component={Carone} options={{ headerShown: false }} />
        <Stack.Screen name='cartwo' component={Cartwo} options={{ headerShown: false }} />
        <Stack.Screen name='carthree' component={Carthree} options={{ headerShown: false }} />
        <Stack.Screen name='carsignup' component={Carsignup} options={{ headerShown: false }} />
        <Stack.Screen name='account' component={Accountsettings} options={{ headerShown: false }} />
        <Stack.Screen name='carlogin' component={Carlogin} options={{ headerShown: false }} />
        <Stack.Screen name='carhome' component={Carhome} options={{ headerShown: false }} />
        <Stack.Screen name='carprofile' component={Carprofile} options={{ headerShown: false }} />
        <Stack.Screen name='carbookings' component={Carbookings} options={{ headerShown: false }} />
        <Stack.Screen name='carwhislist' component={Carwhislist} options={{ headerShown: false }} />
        <Stack.Screen name='carfaqs' component={Carfaqs} options={{ headerShown: false }} />
        <Stack.Screen name='crp' component={Crp} options={{ headerShown: false }} />
        <Stack.Screen name='crm' component={Crm} options={{ headerShown: false }} />
        <Stack.Screen name='crb' component={Crb} options={{ headerShown: false }} />
        <Stack.Screen name='cardetails' component={Cardetails} options={{ headerShown: false }} />
        <Stack.Screen name='carbook' component={Carbooking} options={{ headerShown: false }} />
        <Stack.Screen name='carotp' component={Carotp} options={{ headerShown: false }} />
        <Stack.Screen name='payment' component={Paymentoptions} options={{ headerShown: false }} />
        <Stack.Screen name='summary' component={Summary} options={{ headerShown: false }} />
        <Stack.Screen name='transaction' component={Transactiontype} options={{ headerShown: false }} />
        <Stack.Screen name='dateandtime' component={Cardateandtime} options={{ headerShown: false }} />
        <Stack.Screen name='completed' component={Completed} options={{ headerShown: false }} />
        <Stack.Screen name='cancelled' component={Cancelled} options={{ headerShown: false }} />




      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
