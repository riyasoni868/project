import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function AdminLogin() {
  let [loginData, setLoginData] = useState({ userName: "", password: "" });
  let  navigate =  useNavigate()
  function changeInput(e) {
    let { value, name } = e.target;
    setLoginData((prev) => {
        return { ...prev , [name] : value }
    });
  }
  function login(e){
    e.preventDefault()
    if (loginData.userName == "admin" && loginData.password =="1234") {
        alert("Admin Login")
        navigate("/admin")
    }else{
        alert("wrong password or userName !")
    }
  }

  return (
    <div
      className=" d-flex justify-content-center align-items-center bg-light"
      style={{ height: "80vh" }}
    >
      <div className=" border p-5 bg-white shadow-lg">
        <h4> login to Admin panel</h4>
     <form onSubmit={login}>
        <input
          type="text"
          placeholder="Enter UserName"
          name="userName"
          required
          value={loginData.userName}
          onChange={changeInput}
          className=" form-control my-4"
        />
        <input
          type="password"
          placeholder="Enter password"
          name="password"
          required
          value={loginData.password}
          onChange={changeInput}
          className=" form-control my-4"
        />
        <button className="btn btn-primary"> Admin Login</button>
     </form>
       
      </div>
    </div>
  );
}

export default AdminLogin;
