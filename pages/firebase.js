
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyAgkAnBVEZF8uR1g-riwHY3CRekHXt5n7o",
  authDomain: "solent-e-stores.firebaseapp.com",
  projectId: "solent-e-stores",
  storageBucket: "solent-e-stores.appspot.com",
  messagingSenderId: "1023431440643",
  appId: "1:1023431440643:web:91f554fe21ec417ae11136",
  measurementId: "G-72FFPE3BR9" 
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


const database = getDatabase(app);

export default database;
