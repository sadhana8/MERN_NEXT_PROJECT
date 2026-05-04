//useState hook
//A state of a component is a variable that holds some information that may change over the lifetime of the component
//Whenever the value of the state changes, the component re-renders itself with updated values.


import React, { useState } from "react";

//here useState is hook all hook start with use word  if component is not start with use then that is not declare as use
const CounterComponent = () => {
 const [count, setCount] = useState(15); //set is used to make more declare of first value
 
 ;
 return(
    <div>
    <p>Counter Component - {count}</p>
   <h4>Number id {count % 2 === 0 ? 'Even' : 'Odd'}</h4>
    <button onClick={() => setCount(count + 1)}>Increment</button>
    <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
 );
};

export default CounterComponent;