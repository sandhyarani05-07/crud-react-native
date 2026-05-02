import firebase from "firebase/compat/app";
import 'firebase/compat/auth';
import 'firebase/compat/firestore';


const firebaseConfig = {
    apiKey: "AIzaSyADvqRkKWw9xTh_hqSCf4BeYOpWtdvvC10",
    authDomain: "realtimeexpo-b9c1a.firebaseapp.com",
    databaseURL: "https://realtimeexpo-b9c1a-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "realtimeexpo-b9c1a",
    storageBucket: "realtimeexpo-b9c1a.appspot.com",
    messagingSenderId: "788598951283",
    appId: "1:788598951283:web:0e16df6a0ed4851011c906",
    measurementId: "G-MN9L4QKBT3"
};

if(!firebase.apps.length){
    firebase.initializeApp(firebaseConfig);
}

export {firebase};