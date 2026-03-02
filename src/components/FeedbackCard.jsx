import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function FeedbackCard({keyo, priority, issuecategory, imgurl, fullname, email, timestamp}){

    const navigate = useNavigate();
  return (
    <Card>
      <Card.Img variant="top" src={imgurl} />
      <Card.Body>
        <Card.Title>{fullname}</Card.Title>
        <div>
            <p>Email: {email}</p>
            <p>Timestamp: {timestamp}</p>
        </div>
        <Button variant="primary" onClick={function(){navigate(`details/${keyo}`)}}>Show More</Button>
      </Card.Body>
      <Card.Footer>
        <div className="gap-3 d-flex">
            <Badge bg="secondary">{priority}</Badge>
            <Badge bg="secondary">{issuecategory}</Badge>
        </div>
      </Card.Footer>
    </Card>
  );
}

export default FeedbackCard;