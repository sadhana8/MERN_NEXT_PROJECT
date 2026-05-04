import React, {useEffect, useState} from "react";
import "./App.css"


import MyComponent from "../../incremental/src/components/MyComp";


// import Header from './components/Header';
// import TodoItem from './components/TodoItem';
// import Button from './components/Button';

// import CounterComponent from "./components/CounterComponent";

// import "./style.css";
// const App = () => {
     
    // <div className= "todo-container">
    //   <CounterComponent />
    //   <CounterComponent />
    //   <CounterComponent />
    //   <CounterComponent />
   /* <Header title="Todoie App"/>
    <TodoItem  text="Eat"/>
    <TodoItem completed="true" text="Code" />
    <TodoItem  text="Cook"/>
    <TodoItem  text="Study"/>
    <TodoItem  text="Sleep Again"/>
    <Button /> */
    // </div>

    function App(){

      const [isVisible, setVisible] = useState(true)
      useEffect(() =>{
        console.log("App Comp. is mounting...");
       
      }, []);
      return (
        <div className="App">
         {isVisible ? <MyComponent />:<></>}
          <button onClick={() => setVisible(!isVisible)}>Toggle</button>
        </div>
      );
    };
        
 

export default App;
