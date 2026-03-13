import React, { useState } from "react";
import { useNavigate , Link } from "react-router-dom";
import {loginContext} from "../context/LoginContextProvider"
import { useContext } from "react";
function Login() {

  let [loginData, setLoginData] = useState({ email: "", password: "" });
  let  navigate =  useNavigate()
  let {isLogin , setIsLogin}= useContext(loginContext)
 
  function changeInput(e) {
    let { value, name } = e.target;
    setLoginData((prev) => {
        return { ...prev , [name] : value }
    });
  }

 async function login(e){
    e.preventDefault()
    try {
       let res =  await  fetch("http://localhost:4000/api/login" , {
            method : "post" , 
            body : JSON.stringify(loginData),
            headers:{
                "Content-Type" : "application/json"
            },
            credentials: 'include'
        })
       let data = await res.json()
       alert(data.msg)
      if (res.ok) {
        localStorage.setItem("userID" , data.userID)
        setIsLogin(true)
        navigate("/")
      }
      
    } catch (error) {
        console.log(error)
    }
  }

  return (
    <div
      className=" d-flex justify-content-center align-items-center bg-light"
      style={{ height: "80vh" }}
    >

      <div className=" border p-5 bg-white shadow-lg">
        <h4> WElcome back !</h4>
     <form onSubmit={login}>
        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          required
          value={loginData.email}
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
                <p> Create  Account <Link to="/sign">Click </Link></p>
        
        <button className="btn btn-primary">  Login</button>
     </form>
       
      </div>
    </div>
  );
}

export default Login;

