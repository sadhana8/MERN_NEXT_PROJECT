
import React, { Component } from 'react';
import bellA from "./bellA.png";
import bellB from "./bellB.png";
 class NewComp extends Component{
    constructor(props){
        super(props);

        this.state ={
            message:"subscribe",
            sub: "Subscribe",
            imageURL:bellA
        };
    }
    style= {
        fontStyle:"italic",
        color: "purple"
      };
      buttonChange =() => {
 this.setState({
    message:"Hit the bell icon to never miss an update",
    sub: "Subscribed"
 });
      };
      imageChange=() =>{
        this.setState({
            imageURL:bellB,
            message: "Thank you! Happy learning!"
        });
      };
    render(){
        return(
            <div>
             <h3 style={this.style}>{this.state.message}</h3>
             <button onClick={this.ButtonChange}>{this.state.sub}</button>
             <p/>
             <img 
             style={{ width: "30px", height: "30px"}} 
             src={this.state.imageURL} 
             onClick={this.imageChange}
             alt=""
             />
            </div>
        );
    }
}
export default NewComp;