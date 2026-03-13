import React, { useState , useContext ,useEffect , } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { loginContext } from "../context/LoginContextProvider";
function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    motherName: "",
    fatherName: "",
    course: "",
    date: "",
    timeSlot: ""
  }) ;
let { isLogin } =useContext(loginContext) 
const navigate =  useNavigate()

useEffect(()=>{
   if (!isLogin) {
    navigate("/")
   }
} , [isLogin])


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch("http://localhost:4000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    if (data.success) {
      alert("Seat booked successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        gender: "",
        motherName: "",
        fatherName: "",
        course: "",
        date: "",
        timeSlot: ""
      });
    } else {
      alert("Error: " + data.message);
    }
  } catch (error) {
    alert("Server error: " + error.message);
  }
};

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-lg p-4">
            <h2 className="text-center mb-4">Book your Seat Now !</h2>
            <Form onSubmit={handleSubmit}>
              {/* Full Name */}
                <div className="row">
                <div className="col-md-6">
                    <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
                </div>
                <div className="col-md-6">
                     {/* Gender */}
              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
                </div>
              </div>
                 <div className="row">
            <div className="col-md-6">
                 {/* Email */}
              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </div>
            <div className="col-md-6">
      {/* Phone */}
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter phone number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </div>
             </div>

              {/* Mother's Name */}
              <Form.Group className="mb-3">
                <Form.Label>Mother's Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter mother's name"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleChange}
                />
              </Form.Group>

              {/* Father's Name */}
              <Form.Group className="mb-3">
                <Form.Label>Father's Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter father's name"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                />
              </Form.Group>

              {/* Course List */}
              <Form.Group className="mb-3">
                <Form.Label>Select Course</Form.Label>
                <Form.Select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a course</option>
                  <option value="MS Office">MS Office</option>
                  <option value="Tally ERP 9">Tally ERP 9</option>
                  <option value="Python Programming">Python Programming</option>
                  <option value="C/C++">C / C++</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Java">Java</option>
                </Form.Select>
              </Form.Group>

              {/* Date */}
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              {/* Time Slot */}
              <Form.Group className="mb-3">
                <Form.Label>Time Slot</Form.Label>
                <Form.Select
                  name="timeSlot"
                  value={formData.timeSlot}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a time slot</option>
                  <option value="9am-11am">9:00 AM - 11:00 AM</option>
                  <option value="11am-1pm">11:00 AM - 1:00 PM</option>
                  <option value="2pm-4pm">2:00 PM - 4:00 PM</option>
                  <option value="4pm-6pm">4:00 PM - 6:00 PM</option>
                </Form.Select>
              </Form.Group>

              <div className="d-grid">
                <Button variant="primary" type="submit">
                  Book Seat
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Registration;
