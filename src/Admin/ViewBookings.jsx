import React, { useEffect, useState } from "react";
import { Table, Button, Card } from "react-bootstrap";

function ViewBookings() {

  const [bookings, setBookings] = useState([]);

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/bookings");
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  // Delete booking
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        const response = await fetch(`http://localhost:4000/api/bookings/${id}`, {
          method: "DELETE",
        });

        const data = await response.json();

        if (data.success) {
          alert("Booking deleted successfully");
          fetchBookings(); // refresh bookings
        } else {
          alert("Error deleting booking");
        }

      } catch (error) {
        alert("Server error: " + error.message);
      }
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="col-md-10">

      <Card className="shadow-lg p-4">
        <h2 className="text-center mb-4">View All Bookings</h2>

        <Table striped bordered hover responsive>

          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Gender</th>
              <th>Mother Name</th>
              <th>Father Name</th>
              <th>Course</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time Slot</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((booking, index) => (
                <tr key={booking._id}>
                  <td>{index + 1}</td>
                  <td>{booking.name}</td>
                  <td>{booking.gender}</td>
                  <td>{booking.motherName || "-"}</td>
                  <td>{booking.fatherName || "-"}</td>
                  <td>{booking.course}</td>
                  <td>{booking.email}</td>
                  <td>{booking.phone}</td>
                  <td>{booking.date}</td>
                  <td>{booking.timeSlot}</td>

                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(booking._id)}
                    >
                      Delete
                    </Button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11" className="text-center">
                  No bookings found
                </td>
              </tr>
            )}
          </tbody>

        </Table>

      </Card>

    </div>
  );
}

export default ViewBookings;
