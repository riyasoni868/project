import Testimonials from "../components/Testimonials";
import img from "../img/hero_1.jpg";
import Team from "../components/Team";
import { Play, Laptop, PaintRoller, Blocks } from "lucide-react";
import Hero from "../components/Hero";
import Project from "../components/Project";
function About() {
  return (
    <>
     <Hero title={"About "} desc={"We Make Beautiful Things"}/>

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-6">
            <h1 className="text-primary"> Our Specialties</h1>
            <div className="row mt-5">
              <div className="col-md-6 mb-5">
                <span><Laptop size={35} /></span>
               <h2 className="mt-3">
                   UI/UX Design
                </h2>
                <p className="fs-6 p-text">
                  We craft beautiful and intuitive user interfaces that offer an
                  exceptional user experience.
                </p>
                <a href="#" className="text-white fs-5">
                  Explore More
                </a>
              </div>
              <div className="col-md-6 mb-5">
                <span> <PaintRoller size={35} /></span>
                <h2 className="mt-3">
                   Branding & Identity
                </h2>
                <p className="fs-6 p-text">
                  Build a strong digital presence with our expert branding
                  strategies tailored for your business.
                </p>
                <a href="#" className="text-white fs-5">
                  Explore More
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-1"></div>
          <div className="col-md-5">
            <img src={img} alt="" width={"100%"} className=" rounded" />
          </div>
        </div>
      </div>
      <Team></Team>
      <div className="my-5">
      <hr />
      <Project />

      </div>

   </>
  );
}

export default About;
