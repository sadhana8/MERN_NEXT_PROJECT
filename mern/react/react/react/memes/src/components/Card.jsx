import  Button  from 'react-bootstrap/Button';
import  Card  from 'react-bootstrap/Card';
import React from 'react';
import { useNavigate } from 'react-router-dom';


const MemeCard = (props) => {
    const navigate = useNavigate();
    return (
         <Card style= {{ width: "18rem", margin:"25px"}}>
            <Card.Img varient="top" src="{props.img}" />
            <Card.Body>
                <Card.Title>{props.title}</Card.Title>
                 <Button onClick={e => navigate(`/edit?url=${props.img}`) } varient="primary">Edit</Button>
            </Card.Body>
         </Card>
    );
};
export default MemeCard;