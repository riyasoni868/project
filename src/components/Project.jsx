import hero1 from "../img/hero_1.jpg";
import p1 from "../img/p1.jpg";
import p2 from "../img/p2.jpg";

function Project() {
  return (
    <>
      <div className="container mt-5">
        <div className="text-center">
          <h1 className="fs-1 mb-3">Featured Projects</h1>
          <p className="text-center mb-5">
            Explore some of our most innovative and successful digital
            solutions.
          </p>
        </div>

        <div className="row">
          {/* First Project */}
          <div className="col-md-4 position-relative mb-4">
            <img
              src={hero1}
              alt="E-Commerce Dashboard"
              width="100%"
              className="opacity-50"
            />
            <div className="position-absolute img-text">
              <h2>E-Commerce Dashboard</h2>
              <p>Web Application</p>
            </div>
          </div>

          {/* Second Project */}
          <div className="col-md-4 position-relative mb-4">
            <img
              src={p1}
              alt="Fitness Tracker App"
              width="100%"
              className="opacity-50"
            />
            <div className="position-absolute img-text">
              <h2>Fitness Tracker App</h2>
              <p>Mobile + Web App</p>
            </div>
          </div>

          {/* Third Project */}
          <div className="col-md-4 position-relative mb-4">
            <img
              src={p2}
              alt="Portfolio Website"
              width="100%"
              className="opacity-50"
            />
            <div className="position-absolute img-text">
              <h2>Portfolio Website</h2>
              <p>Creative Showcase</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Project;
