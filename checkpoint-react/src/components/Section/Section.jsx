import "./Section.css";
import React from "react";
import image1 from '../../assets/images/image1.jpg'
import Card from 'react-bootstrap/Card';

function Section() {
  return (
    <Card className="bg-dark text-white">
      <Card.Img src={image1} alt="Card image" />
      <Card.ImgOverlay>
        <Card.Title className="text-white backgroundColor: bg-danger"><h1>Checkpoint REACT</h1></Card.Title><br/><br/><br/><br/>
        <Card.Text> 
         <h2> Checkpoint sur les fondements de React !</h2>
        </Card.Text> <br/><br/><br/><br/><br/><br/><br/>
        <Card.Text><h1>Merçi pour votre visite !</h1></Card.Text>
      </Card.ImgOverlay>
    </Card>
  );
}

export default Section;