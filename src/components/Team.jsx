import React from 'react';
// import img from "../img/person_3.jpg";
import img1 from "../img/female.jpg";
import img2 from "../img/male.jpg";
import img from "../img/male1.jpg";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const teamMembers = [
  {
    name: "Rohan",
    title: "Co-Founder, President",
    desc: "Christine is the visionary behind our success. She brings leadership, creativity, and clarity to every project.",
    image: img,
  },
  {
    name: "Nisha jain",
    title: "Lead Developer",
    desc: "Michael leads our development team with cutting-edge tech and a passion for problem solving.",
    image: img1,
  },
  {
    name: "Sarah ",
    title: "UI/UX Designer",
    desc: "Sarah transforms ideas into stunning visuals and smooth user experiences.",
    image: img2,
  }
];

function Team() {
  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-5">Our Team</h1>
      <div className="row justify-content-center g-5">
        {teamMembers.map((member, index) => (
          <div className="col-md-4 text-center" key={index}>
            <img src={member.image} alt={member.name} width={"70%"} className="rounded-circle mb-3" />
            <h5>{member.name}</h5>
            <span className="d-block text-muted mb-2">{member.title}</span>
            <p>{member.desc}</p>
            <div className="d-flex justify-content-center gap-3 mt-3">
              <a href="#" className="text-white bg-dark p-2 rounded-circle">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-white bg-dark p-2 rounded-circle">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white bg-dark p-2 rounded-circle">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white bg-dark p-2 rounded-circle">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
