// src/firebase.js
    import { initializeApp } from "firebase/app";
    //  import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";


  // Your web app's Firebase configuration
  //Project Name : My Timer / ngfire-storage
  var firebaseConfig = {
    apiKey: "AIzaSyCzwi_MQFV8peE3At_GqPv2kDZ7z3sYgSQ",
    authDomain: "ngfire-storage.firebaseapp.com",
    databaseURL: "https://ngfire-storage.firebaseio.com",
    projectId: "ngfire-storage",
    storageBucket: "ngfire-storage.appspot.com",
    messagingSenderId: "1010393130795",
    appId: "1:1010393130795:web:0782a5d0449fc4907b076e"
  };
  // Initialize Firebase
const app = initializeApp(firebaseConfig);

export const songsDB = getFirestore(app);

export const storage = getStorage(app);

export default app