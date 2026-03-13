import React, { useState, useEffect } from "react";

function ViewContact() {

  const [allContact, setAllContact] = useState([]);

  // Fetch contact data
  function viewData() {
    fetch("http://localhost:4000/api/viewcontact")
      .then((res) => res.json())
      .then((data) => {
        setAllContact(data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    viewData();
  }, []);

  // Delete contact
  function deleteContact(e) {
    let _id = e.target.id;

    fetch(`http://localhost:4000/api/deleteContact/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        alert(data.msg);
        viewData(); // refresh table
      })
      .catch((error) => alert(error));
  }

  return (
    <div className="col-md-10">
      <h1 className="text-center">Contact</h1>

      <table className="table table-hover">
        <thead>
          <tr>
            <th>Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {allContact.map((con) => {
            return (
              <tr key={con._id}>
                <td>{con.name}</td>
                <td>{con.lastName}</td>
                <td>{con.email}</td>
                <td>{con.sub}</td>

                <td>
                  <button
                    className="btn btn-danger"
                    id={con._id}
                    onClick={deleteContact}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ViewContact;
