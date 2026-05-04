import { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getDatabase, set, ref} from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDEOlv9-NwLr6hhXI2Jp-Y6FJZi1khiySY",
    authDomain: "app-486fb.firebaseapp.com",
    projectId: "app-486fb",
    storageBucket: "app-486fb.firebasestorage.app",
    messagingSenderId: "791760035764",
    appId: "1:791760035764:web:00f05154753b4f04ccdce1",
    databaseURL: "https://app-486fb-default-rtdb.firebaseio.com/"
  };
  const firebaseApp = initializeApp(firebaseConfig);
  const firebaseAuth = getAuth(firebaseApp);
  const database = getDatabase(firebaseApp);

  const FirebaseContext = createContext(null);

  export const useFirebase = () => useContext(FirebaseContext);

  export const firebaseProvider = (props) => {
    const signupUserWithEmailAndPassword = (email, password ) => {
        return createUserWithEmailAndPassword(firebaseAuth, email, password);
    };
    const putData = (key,data) => set(ref(database, key), data);

    

    return (
        <FirebaseContext.Provider
        value={{ signupUserWithEmailAndPassword, putData}}>
            {props.children}
        </FirebaseContext.Provider>
    );
  };

  export const app = initializeApp(firebaseConfig);
