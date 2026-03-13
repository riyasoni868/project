import React, { useEffect ,useState } from "react";

function AdminHome() {
  const [count, setCount] = useState({});
  const fetchCount = async () => {
  try {
    const response = await fetch("http://localhost:4000/api/bookings/count");
    const data = await response.json();
    if (data.success) setCount(data.count);
  } catch (error) {
    console.error("Error fetching count:", error);
  }
};
useEffect(()=>{
    fetchCount()
} , [])
  return (
    <div className="col-md-10 bg-light min-vh-100 p-4">
      <div className="row g-4">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 rounded-3 text-center p-3">
            <h2 className="text-primary">Register No</h2>
            <p className="fs-4 fw-bold">{count.bookingCount}</p>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 rounded-3 text-center p-3">
            <h2 className="text-success">Enquiry </h2>
             <p className="fs-4 fw-bold">{count.contactCount}</p>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 rounded-3 text-center p-3">
            <h2 className="text-danger">Blogs</h2>
            
            <p className="fs-4 fw-bold">{count.blogCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminHome;

