import React from "react";
import logo from './logo.svg';
import './App.css';
import FC from "./Components/FunctionalComp";
import {ClassComp,ClassComp1} from "./Components/ClassComp";
import Click from "./Components/Click";
import Counter from "./Components/Counter";
import ParentComp from "./Components/ParentComp";
import NewComp from "./Components/NewComp";
class App extends React.Component {
  style= {
    fontStyle:"bold",
    color: "teal"
  };
  render(){
  return (
    <div className="App">
    <h1 style={this.styles}>Hello Welcome first React component class</h1>
    <FC />
    <ClassComp />
    <ClassComp1 />
    <Click />
    <Counter />
    <ParentComp />   
    {/* <Classprops name="sadhana" place="PlaceX"><p>Child Component</p></Classprops> 
    <Classprops name="Bijay" place="PlaceY"><button>Click Me</button></Classprops> 
    <Classprops name="Sudha" place= "PlaceZ"/> 
    <Functionprops name="Learner 4" place="PlaceA"/> {" "} */}
    <NewComp /> 
    </div>
  );
}
}

export default App;
