// Import the functions you need from the SDKs you need
import { getApps, initializeApp } from "firebase/app";
import { getAuth, initializeAuth,getReactNativePersistence} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCj0EfAdegMOL0wlC4DvlMu5J_1enY4TDM",
  authDomain: "carrent-817f9.firebaseapp.com",
  projectId: "carrent-817f9",
  storageBucket: "carrent-817f9.appspot.com",
  messagingSenderId: "117627422567",
  appId: "1:117627422567:web:d5edc29021dc43d24851c2",
  measurementId: "G-V9GP7GP26K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
let auth;
if(getApps().length==0){
auth=initializeAuth(app,{
    persistence:getReactNativePersistence(ReactNativeAsyncStorage)
})
}
else{
    auth=getAuth();
}

export default auth;