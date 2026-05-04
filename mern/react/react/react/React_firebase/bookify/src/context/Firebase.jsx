import { createContext, useContext, useState, useEffect  } from "react";
import { initializeApp } from "firebase/app";
import { 
  getAuth,
   createUserWithEmailAndPassword, 
   signInWithEmailAndPassword, 
   GoogleAuthProvider,
   signInWithPopup,
   onAuthStateChanged,
  } from "firebase/auth";

import { getFirestore, collection, addDoc, getDocs} from 'firebase/firestore';
import { getStorage, ref, uploadBytes } from 'firebase/storage'

const FirebaseContext = createContext(null);

const firebaseConfig = {
    apiKey: "AIzaSyBdHp5pnhodGk8qYBAfwbT18UWXQ4_UbnQ",
    authDomain: "bookify-5dd71.firebaseapp.com",
    projectId: "bookify-5dd71",
    storageBucket: "bookify-5dd71.firebasestorage.app",
    messagingSenderId: "476574829441",
    appId: "1:476574829441:web:a38eff566acc3f85bbf680"
  }

export const useFirebase = () => useContext(FirebaseContext);

const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);

const firestore = getFirestore(firebaseApp);
const storage = getFirestore(firebaseApp);

const googleProvider = new GoogleAuthProvider();

export const FirebaseProvider = (props) => {

  const [user, setUser] = useState(null);
useEffect(() => {
  onAuthStateChanged(firebaseAuth, (user) =>{
    if(user) setUser(user);
    else setUser(null);
  });
}, []);

  const signupUserWithEmailAndPassword = (email, password) =>
    createUserWithEmailAndPassword(firebaseAuth, email, password);

  const signinUserWithEmailAndPass = (email, password ) => signInWithEmailAndPassword(firebaseAuth, email,password);

  const signinWithGoogle = () => signInWithPopup(firebaseAuth, googleProvider);
  const handleCreateNewListing = async (name, isbn, price, cover) => {
    const imageRef = ref(storage, `uploads/images/${Date.now()}-${cover.name}`);
    const uploadResult = await uploadBytes(imageRef, cover);
    await addDoc(collection(firestore, 'books'),{
      name,
      isbn,
      price,
      imageURL: uploadResult.ref.fullPath,
      userId: user.uid,
      userEmail: user.Email,
      displayName: user.displayName,
      photoURL: user.photoURL
    });
  };

  const listAllBooks = () => {
    return getDocs(collection(firestore, "books"));
  };

  const isLoggedIn = user ? true : false;


    return (
       <FirebaseContext.Provider 
    value={{signinWithGoogle,
    signupUserWithEmailAndPassword,
     signinUserWithEmailAndPass,
     handleCreateNewListing,
     listAllBooks,
     isLoggedIn,
     }}>
      {props.children}
    </FirebaseContext.Provider>
    );
};

