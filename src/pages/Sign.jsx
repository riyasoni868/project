import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
function Sign() {
  let [isShow, setIsShow] = useState(false);
  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [showMassage, setShowMessage] = useState("");
  async function handelSubmit(e) {
    e.preventDefault();
    if (password != confirmPassword) {
      setShowMessage("password not match !");
    }
    let formData = { firstName, lastName, email, password, confirmPassword };
    try {
      let res = await fetch("http://localhost:4000/api/sign", {
        method: "post",
        body: JSON.stringify(formData),
        headers: {
          "content-Type": "application/json",
        },
      });
      const data = await res.json()
      alert(data.msg)
      setEmail("")
      setFirstName("")
      setLastName("")
      setPassword("")
      setConfirmPassword("")
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className=" d-flex justify-content-center align-items-center my-5 ">
      <form className="border p-5 shadow-lg" onSubmit={handelSubmit}>
        <h1 className="text-center">Register</h1>
        <p className="text-center border-bottom pb-3">
          Create your account. It's free and only takes a minute.
        </p>
        <div className="row">
          <div className="col-md-6">
            <label htmlFor="Name" className=" form-label">
              Enter Your Name :
            </label>
            <input
              type="text"
              className=" form-control border-2 border-black"
              placeholder="Rohan"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
              }}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="Name" className=" form-label">
              Enter Your Last Name :
            </label>
            <input
              type="text"
              className=" form-control"
              placeholder="Sharma"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
              }}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <label htmlFor="Name" className=" form-label">
              Enter Your Email :
            </label>
            <input
              type="email"
              className=" form-control"
              placeholder="rohan@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className="col-md-12 position-relative">
            <label htmlFor="Name" className=" form-label">
              Enter Password :
            </label>
            <input
              type={isShow == true ? "text" : "password"}
              className=" form-control"
              placeholder="****"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            <span
              className=" position-absolute top-50 end-0 mx-4"
              onClick={() => {
                setIsShow(!isShow);
              }}
            >
              {" "}
              {isShow ? (
                <>
                  <Eye />{" "}
                </>
              ) : (
                <>
                  <EyeOff></EyeOff>
                </>
              )}{" "}
            </span>
          </div>
          <div className="col-md-12">
            <label htmlFor="Name" className=" form-label">
              Confirm Password :
            </label>
            <input
              type="text"
              className=" form-control"
              placeholder="****"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
              }}
            />
          </div>
          <p className="text-danger">{showMassage}</p>
        </div>
        <p> If all ready account <Link to="/login">Click to Login </Link></p>
        <div className="text-center">
          <button className="btn btn-primary mt-3 w-50">Register</button>
        </div>
      </form>
    </div>
  );
}

export default Sign;
