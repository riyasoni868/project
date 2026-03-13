import React, { useEffect } from "react";
import Hero from "../components/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Laptop,
  Code,
  ShieldCheck,
  Cloud,
  Smartphone,
  Database,
} from "lucide-react";

function Service() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const services = [
    {
      title: "Web Development",
      desc: "Custom, responsive, and high-performance websites for your business using the latest technologies.",
      icon: <Code size={45} />,
    },
    {
      title: "UI/UX Design",
      desc: "Design user-centric interfaces that enhance user satisfaction and brand value.",
      icon: <Laptop size={45} />,
    },
    {
      title: "Cybersecurity",
      desc: "Comprehensive security solutions to protect your digital assets and data from cyber threats.",
      icon: <ShieldCheck size={45} />,
    },
    {
      title: "Cloud Services",
      desc: "Seamless cloud migration, deployment, and management on AWS, Azure, and Google Cloud.",
      icon: <Cloud size={45} />,
    },
    {
      title: "Mobile App Development",
      desc: "Build scalable and user-friendly iOS and Android apps to connect with your mobile users.",
      icon: <Smartphone size={45} />,
    },
    {
      title: "Database Management",
      desc: "Optimized database solutions for storing, organizing, and accessing your data efficiently.",
      icon: <Database size={45} />,
    },
  ];

  return (
    <div>
      <Hero
        title="Our Services"
        desc="Empowering Your Business with Technology"
      />

      <div className="container my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">What We Offer</h2>
          <p className="text-muted">
            We deliver high-quality digital solutions tailored to your business needs.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div
              className="col-md-4"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="service-card p-4 text-center h-100">
                <div className="icon-wrapper mb-3">
                  {service.icon}
                </div>
                <h4 className="fw-bold">{service.title}</h4>
                <p className="text-muted">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Service;
