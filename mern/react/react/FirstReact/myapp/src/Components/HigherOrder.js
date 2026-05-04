import React from "react";

const UpdatedComp = OriginalComp =>{
    class NewComp extends React.Component{
        render(){
            return <originalComp name="The user"/>;

        }
    }
    return NewComp;
}

export default UpdatedComp;