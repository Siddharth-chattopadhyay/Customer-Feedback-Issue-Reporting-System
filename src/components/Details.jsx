import { useParams } from "react-router-dom";
import Accordion from 'react-bootstrap/Accordion';
import ListGroup from 'react-bootstrap/ListGroup';

function Details({ feedbacks }){
    const { id } = useParams();
    const feedback = feedbacks[id];

    return (
        <>
            <p className="my-3">Full Name: {feedback.fullname}</p>
            <p className="my-3">Email: {feedback.email}</p>
            <p className="my-3">Category: {feedback.issuecategory}</p>
            <p className="my-3">Priority: {feedback.priority}</p>
            <Accordion>
                <Accordion.Item>
                    <Accordion.Header>Click to see image</Accordion.Header>
                    <Accordion.Body>
                        <img src={feedback.imgurl} alt="Image of the user feedback" className="img-fluid" />
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>

            
            <div className="my-3">
                <p className="m-0">Detailed Description:</p>
                <div style={{border: "2px solid black", borderRadius: "10px", padding: "20px", textAlign: "left"}}>
                    {feedback.detaileddescription}
                </div>
            </div>

            <div className="my-3">
                <p className="m-0">Additional Notes:</p>
                <div style={{border: "2px solid black", borderRadius: "10px", padding: "20px", textAlign: "left"}}>
                    {feedback.additionalnotes}
                </div>
            </div>

            <div className="my-3">
                <p className="m-0">Steps to Reproduce:</p>
                <ListGroup style={{border: "2px solid black"}}>
                    {feedback.steps.length < 1? "No Data" : feedback.steps.map((v, i) =>
                    <ListGroup.Item style={{border: "2px solid gray", textAlign: "left"}} key={i}>
                        {<span className="fw-bold">{i + 1}.</span>} {v}
                    </ListGroup.Item>
                )}
                </ListGroup>
            </div>

            <div className="my-3">
                <p className="m-0">Suggetions:</p>
                <ListGroup style={{border: "2px solid black"}}>
                    {feedback.suggestions.length < 1? "No Data" : feedback.suggestions.map((v, i) => <ListGroup.Item style={{border: "2px solid gray", textAlign: "left"}} key={i}>
                        {<span className="fw-bold">{i + 1}.</span>} {v}
                    </ListGroup.Item>)}
                </ListGroup>
            </div>
        </>
    )
}

export default Details;