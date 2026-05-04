import { useState } from 'react';
import { useFirebase } from './context/Firebase';
import './App.css';

function App() {
  const firebase = useFirebase();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const putDataNew = () => {
    firebase.putData("root/a/b", { id:1 });
  };
  return (
    <div className="App">
      <h1>Firebase</h1>
      <input
      onChange= {(e) => setEmail(e.target.value)}
      value={email}
      type="email"
      placeholder='Enter Email'
      />
      <input
      onChange= {(e) => setPassword(e.target.value)}
      value={password}
      type="password"
      placeholder='Enter Password'
      />
      <button
      onClick={() => {
        firebase.signupUserWithEmailAndPassword(email, password);
        // eslint-disable-next-line no-useless-concat
        firebase.putData("users/" + "sadhana", {email, password});
      }}
      >
        Signup
      </button>
      <button onClick={putDataNew}>Trigger</button>
    </div>
  );
}

export default App;
