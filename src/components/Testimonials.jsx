import React from "react";
import female from "../img/female.jpg";
import person3 from "../img/person_3.jpg";
import male1 from "../img/male1.jpg";

function Testimonials() {
  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1 className="fs-1 mb-5">What Our Clients Say</h1>
      </div>

      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">

          {/* First Slide */}
          <div className="carousel-item active">
            <div className="w-50 m-auto">
              <p className="text-center">
                “The team at NexaSoft completely transformed our online presence.
                Their attention to detail and creativity exceeded our expectations.”
              </p>
              <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
                <img
                  src={female}
                  alt="Rajni Devi"
                  width={80}
                  height={80}
                  className="round-img"
                />
                <p className="fs-5 mb-0">Rajni Devi</p>
              </div>
            </div>
          </div>

          {/* Second Slide */}
          <div className="carousel-item">
            <div className="w-50 m-auto">
              <p className="text-center">
                “Professional, responsive, and highly skilled.
                We’ve seen a 300% increase in engagement.”
              </p>
              <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
                <img
                  src={person3}
                  alt="Daksh Soni"
                  width={80}
                  height={80}
                  className="round-img"
                />
                <p className="fs-5 mb-0">Daksh Soni</p>
              </div>
            </div>
          </div>

          {/* Third Slide */}
          <div className="carousel-item">
            <div className="w-50 m-auto">
              <p className="text-center">
                “NexaSoft delivered exactly what we needed.
                Fast, friendly, and flawless execution.”
              </p>
              <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
                <img
                  src={male1}
                  alt="Jashan Soni"
                  width={80}
                  height={80}
                  className="round-img"
                />
                <p className="fs-5 mb-0">Jashan Soni</p>
              </div>
            </div>
          </div>

        </div>

        {/* Previous Button */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* Next Button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

export default Testimonials;