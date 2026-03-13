import Hero from "../components/Hero";
import { useState } from "react";

function Contact() {
  let [name, setName] = useState("");
  let [lastName, setLastName] = useState("");
  let [email, setEmail] = useState("");
  let [sub, setSub] = useState("");
  let [msg, setMsg] = useState("");

  function contactForm(e) {
    let data = {
      name,
      lastName,
      email,
      sub,
      msg,
    };
    e.preventDefault();
    fetch("http://localhost:4000/", {
      method: "post",
      body: JSON.stringify(data),
      headers: {
        "content-Type": "application/json",
      },
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data.msg);
        alert("messages send  , Thanks! ");
        setEmail("");
        setLastName("");
        setMsg("");
        setSub("");
        setName("");
      })
      .catch((error) => {
        console.log(error);
        alert("server Error");
      });
  }

  return (
    <div>
      <Hero
        title={"Contact Us"}
        desc={"We Build Smart Solutions for Your Business"}
      />
      <div className="container-fluid bg-light">
        <div className="container p-5">
          <div className="row">
            <div className="col-md-7 box p-3">
              <h2>Get in Touch</h2>
              <form onSubmit={contactForm}>
                <div className="row">
                  <div className="col-md-6">
                    <label className="form-label">First Name</label>
                    <input
                      required
                      type="text"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Last Name</label>
                    <input
                      required
                      type="text"
                      className="form-control"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                <label className="form-label mt-3">Email</label>
                <input
                  required
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />

                <label className="form-label mt-3">Subject</label>
                <input
                  required
                  type="text"
                  className="form-control"
                  value={sub}
                  onChange={(e) => setSub(e.target.value)}
                  placeholder="e.g. Project inquiry, Support, Feedback"
                />

                <label className="form-label mt-3">Message</label>
                <textarea
                  rows={6}
                  className="form-control"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Write your message here..."
                ></textarea>

                <button className="btn btn-primary rounded-5 p-2 px-4 fs-5 mt-4">
                  Submit
                </button>
              </form>
            </div>

            <div className="col-md-5">
              <div className="box mb-4">
                <h6 className="font">Head Office</h6>
                <p className="p-text">
                  101 Tech Valley, Sector 5, Bengaluru, India – 560103
                </p>
                <h6 className="font">Phone</h6>
                <p className="p-text">+91 98765 43210</p>
                <h6 className="font">Email</h6>
                <p className="p-text">contact@coderipple.com</p>
              </div>
              <div className="box">
                <h5 className="font">Let’s Collaborate</h5>
                <p className="p-text">
                  Looking to build a modern web application, automate business
                  processes, or need a reliable tech partner? We're here to help
                  your ideas take shape with cutting-edge solutions.
                </p>
                <button className="btn btn-primary rounded-5 p-2 px-4 fs-5">
                  Schedule a Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
