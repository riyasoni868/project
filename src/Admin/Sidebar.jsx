import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="col-md-2 bg-primary d-flex flex-column p-3" style={{ height: "100vh" }}>
      <h4 className="text-white mb-4">Admin Panel</h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link to="" className="nav-link text-white fw-semibold">
            Dashboard
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="contact" className="nav-link text-white fw-semibold">
            View Contact
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="addBlog" className="nav-link text-white fw-semibold">
            Add Blog
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="viewBlog" className="nav-link text-white fw-semibold">
            View Blog
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="viewBooking" className="nav-link text-white fw-semibold">
            Booking
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="../" className="nav-link text-white fw-semibold">
            Logout
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;

