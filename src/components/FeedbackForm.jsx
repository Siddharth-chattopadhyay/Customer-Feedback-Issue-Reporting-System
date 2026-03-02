import react, { useRef } from "react";
import Form from 'react-bootstrap/Form';
import DynamicList from "./DynamicList";
import { useNavigate } from "react-router-dom";

function SubmissionForm({onSub}){
    const [form, setForm] = react.useState({
        "fullname": "",
        "email": "",
        "issuecategory": "undefined",
        "priority": "undefined",
        "detaileddescription": ""
    });

    const stepListValues = useRef([]);
    const sugListValues = useRef([]);
    const screenshot = useRef(null);
    const additionalnotes = useRef(null);

    const [formValid, setFormValid] = react.useState({
        "imageUrl": false,
        "additionalnotes": false
    });
    
    function handleChange(e){
        setForm({...form, [e.target.name]: e.target.value});
    };

    const navigate = useNavigate();

    const fullnameValid = form.fullname.match(/[^\w\s\.]/g) === null && form.fullname.length > 10;
    const emailValid = form.email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/) !== null;
    const issueSelected = form.issuecategory !== "undefined";
    const prioritySelected = form.priority !== "undefined";
    const detailedDescription = form.detaileddescription.length;

    return (
        <>
            <h1>Customer Feedback & Issue Reporting System</h1>
            <div className="d-flex align-items-start justify-content-evenly w-100 gap-4 my-5">
                <div className="w-100">
                    <Form.Control placeholder="Full Name" name="fullname" isValid={fullnameValid} isInvalid={!fullnameValid} onChange={handleChange}/>
                    <Form.Control.Feedback type="invalid">Please Enter your name</Form.Control.Feedback>
                </div>
                <div className="w-100">
                    <Form.Control name="email" onChange={handleChange} isValid={emailValid} isInvalid={!emailValid} placeholder="email"/>
                    <Form.Control.Feedback type="invalid">Please enter valid email</Form.Control.Feedback>
                </div>
            </div>
            <div className="d-flex align-items-center justify-content-evenly w-100 gap-4 my-5">
                <div className="w-100">
                    <Form.Select aria-label="Default select example" name="issuecategory" onChange={handleChange} isValid={issueSelected} isInvalid={!issueSelected}>
                        <option value="undefined">Select an Option</option>
                        <option value="bug">Bug Report</option>
                        <option value="suggestion">Suggestion</option>
                        <option value="complaint">Complaint</option>
                        <option value="other">Other</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">Select an issue category</Form.Control.Feedback>
                </div>
                <div className="w-100">
                    <Form.Select aria-label="Default select example" name="priority" onChange={handleChange} isValid={prioritySelected} isInvalid={!prioritySelected}>
                        <option value="undefined">Select an Option</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">Please select a priority</Form.Control.Feedback>
                </div>
            </div>
            <div className="w-100 gap-4 my-5">
                <Form.Control as="textarea" isValid={detailedDescription} isInvalid={!detailedDescription} placeholder="Detailed Description" rows={3} name="detaileddescription" className="border-dark" onChange={handleChange} />
                <Form.Control.Feedback type="invalid">Please Enter Description</Form.Control.Feedback>
            </div>
            <div className="w-100 gap-4 my-5">
                <Form.Control placeholder="Image URL" ref={screenshot} isValid={formValid.imageUrl} isInvalid={!formValid.imageUrl} onBlur={function(e){setFormValid({...formValid, "imageUrl": e.target.value.length > 10})}}/>
                <Form.Control.Feedback type="invalid">Please Enter valid Image URL and then click outside</Form.Control.Feedback>
            </div>
            <div className="w-100 gap-4 my-5">
                <Form.Control as="textarea" ref={additionalnotes} isValid={formValid.additionalnotes} isInvalid={!formValid.additionalnotes} placeholder="Additional Notes" rows={3} className="" onBlur={function(e){setFormValid({...formValid, "additionalnotes": e.target.value.length})}} />
                <Form.Control.Feedback type="invalid">Please Enter Additional Notes and then click outside</Form.Control.Feedback>
            </div>
            <div>
                <p>Steps to Reproduce</p>
                <DynamicList onAnyChange={(e) => {stepListValues.current = e;}} values={stepListValues.current}/>
            </div>
            <div>
                <p>Suggested Improvement</p>
                <DynamicList onAnyChange={(e) => {sugListValues.current = e}} values={sugListValues.current}/>
            </div>
            <button className="btn btn-primary my-5" onClick={function(){
                if (!(formValid.imageUrl && formValid.additionalnotes && fullnameValid && emailValid && issueSelected && prioritySelected && detailedDescription)) return alert("Please enter valid data first");
                onSub({...form, steps: stepListValues.current, suggestions: sugListValues.current, imgurl: screenshot.current.value, additionalnotes: additionalnotes.current.value, timestamp: new Date().toISOString()}); navigate("/");}}>Submit</button>
        </>
    );
};

export default SubmissionForm;