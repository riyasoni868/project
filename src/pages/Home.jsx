import React, { useState, useEffect } from "react";
import Project from "../components/Project";
import Testimonials from "../components/Testimonials";
import about1 from "../img/about_1.jpg";
import { Play, Laptop, PaintRoller, Blocks } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {


  const texts = [
    "We Build Cutting-Edge Digital Solutions",
    "Empowering Brands Through Innovation",
    "Modern Web & App Development"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <main className="bg-img d-flex justify-content-center align-items-center position-relative">
        <div className="text-center text-white position-absolute">
          
          {/*  Animated Text */}
          <h1 key={index} className="fs-1 fade-text">
            {texts[index]}
          </h1>

          <Link to={"/contact"}>
            <button className="btn btn-primary rounded-5 p-2 px-4 fs-5 mt-5">
              Let's Talk
            </button>
          </Link>
        </div>
      </main>

      {/* Black Section */}
      <div className="container bg-black text-white p-4 container-black">
        <div className="row">
          <div className="d-flex align-items-center gap-3 mb-5">
            <span className="p-3 bg-primary rounded-5">
              <Play color="#ffffff" fill="#ffffff" />
            </span>
            <h5>
              Discover NexaSoft - Your Future-Ready <br />
              Digital Transformation Partner
            </h5>
          </div>
        </div>

        <div className="row d-flex justify-content-center">
          <div className="col-md-6">
            <img src={about1} alt="About Us" width="100%" />
          </div>

          <div className="col-md-6">
            <div className="row">
              <div className="col-md-6 mb-5">
                <h2><Laptop size={35} /> UI/UX Design</h2>
                <p className="fs-6">
                  We craft beautiful and intuitive user interfaces that offer
                  an exceptional user experience.
                </p>
              </div>

              <div className="col-md-6 mb-5">
                <h2><PaintRoller size={35} /> Branding & Identity</h2>
                <p className="fs-6">
                  Build a strong digital presence with our expert branding
                  strategies tailored for your business.
                </p>
              </div>

              <div className="col-md-6 mb-5">
                <h2><Blocks size={35} /> Custom Development</h2>
                <p className="fs-6">
                  We deliver high-performance applications with seamless
                  functionality and scalability.
                </p>
              </div>

              <div className="col-md-6 mb-5">
                <h2>🚀 Digital Marketing</h2>
                <p className="fs-6">
                  Reach the right audience at the right time with our tailored
                  digital marketing solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Project />
      <div className="my-5">
        <Testimonials />
      </div>
    </div>
  );
}

export default Home;