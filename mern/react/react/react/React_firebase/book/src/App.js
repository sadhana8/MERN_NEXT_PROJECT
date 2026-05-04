import './App.css';
import SignupPage from './pages/Signup';
import SigninPage from './pages/Signin';
import {getDatabase, ref, set } from "firebase/database";
import {getAuth , createUserWithEmailAndPassword} from "firebase/auth";
import { app } from "./firebase";

//for firebase authentication
const auth = getAuth(app);
//for firebase database
const db = getDatabase(app);

function App() {

  const signupUser = () => { 
    createUserWithEmailAndPassword(
     auth, 
    "sadhanasudhag@gmail.com",
    "Sadhana@123"
  ).then((value) => console.log(value));
};

  const putData = () => {
    set(ref(db, 'users/sadhana'),
  {
    id:1,
    name:"Sadhana Sudha",
    age:22,
  });
  };

 return (
    <div className="App">
      <SignupPage />
      <SigninPage />
      <h1>Firebase database</h1>
      <button onClick={putData}>Put data</button>
      <br />
      <h1>Create Authentication User</h1>
      <button onClick={signupUser}>Create User</button>
    </div>
  );
}

export default App;
