import React from 'react'
import { Form } from 'react-bootstrap'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';


function Contact() {
  return (
    <div id='contact' style={{margin:"10px 15%",backgroundColor:"rgba(245, 190, 96, 1)"}}>
      <h1 style={{textAlign:"center", margin:"30px ", fontSize:"50px"}}>Contact</h1>
      
       <div style={{ display: "flex", justifyContent: "space-around", margin: "40px 0" }}>
  
  <div style={{ textAlign: "center" }}>
    <FaMapMarkerAlt size={30} />
    <h5>Address</h5>
    <p>Kochi, Kerala, India</p>
  </div>

  <div style={{ textAlign: "center" }}>
    <FaPhoneAlt size={30} />
    <h5>Phone</h5>
    <p>+91 98765 43210</p>
  </div>

  <div style={{ textAlign: "center" }}>
    <FaEnvelope size={30} />
    <h5>Email</h5>
    <p>luminar@gmail.com</p>
  </div>

</div>
<p style={{ textAlign: "center", fontSize: "18px", margin: "20px 100px" }}>
  Have questions or need assistance? Our team is always ready to help you.
  Reach out to us for course details, support, or general inquiries, and we’ll
  respond as quickly as possible.
</p>

      <div>
        <Form style={{margin:'100px'}}>
      <h1 style={{textAlign:"center", margin:"30px ", fontSize:"30px"}}>Get in Touch..</h1>
          
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="luminar@gmail.com" readOnly/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Example textarea</Form.Label>
        <Form.Control as="textarea" rows={3} />
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
        <Form.Label column sm="2">
          Password
        </Form.Label>
        <Col sm="10">
          <Form.Control type="password" placeholder="Password" />
        </Col>
      </Form.Group>
      <Form.Select aria-label="Default select example">
      <option>Open this select menu</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </Form.Select>
    <Form.Check // prettier-ignore
        type="switch"
        id="custom-switch"
        label="Accept the terms and conditions"
        style={{marginTop:'30px'}}
      />
      <Button variant='dark' style={{margin:'40px 45%'}}>Submit</Button>
    </Form> 
      </div>

     

    </div>
    
  )
}

export default Contact

const styles={
  form:{
    width:"70%"
  }
}
