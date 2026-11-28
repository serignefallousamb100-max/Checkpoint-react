import "./Cartes.css";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import image1 from "../../assets/images/image1.jpg";

const cartes = [
  {
    titre: "Design moderne",
    texte: "Une interface simple, claire et responsive.",
  },
  {
    titre: "Développement React",
    texte: "Des composants réutilisables et dynamiques.",
  },
  {
    titre: "Responsive",
    texte: "Une expérience adaptée aux écrans mobiles.",
  },
];

function Cartes() {
  return (
    <Row xs={1} md={3} className="g-4 m-5">
      {cartes.map((carte, index) => (
        <Col key={index}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Img
              variant="top"
              src={image1}
              alt={carte.titre}
              className="card-image"
            />

            <Card.Body className="d-flex flex-column">
              <Card.Title>{carte.titre}</Card.Title>
              <Card.Text>{carte.texte}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default Cartes;