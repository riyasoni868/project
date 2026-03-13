import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CloudDownload,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { loginContext } from "../context/LoginContextProvider";
function Navbar() {
  let { isLogin, setIsLogin } = useContext(loginContext);

  useEffect(() => {
    fetch("http://localhost:4000/api/checkToken", {
      credentials: "include",
    })
      .then((res) => {
        if (res.ok) {
          setIsLogin(true);
        } else {
          setIsLogin(false);
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
      })
      .catch((error) => console.log(error));
  }, [isLogin]);

  const logoutUser = async () => {
    try {
      const res = await fetch("http://localhost:4000/logout", {
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.clear("userID");
        setIsLogin(false);
        
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="container-fluid border ">
      <div className="container">
        <div className="d-flex gap-3 justify-content-between">
          <div className="d-flex flex-wrap gap-3">
            <p>
              phone : <a href="">+19 8684056601</a>{" "}
            </p>
            <p>
              Email: <a href="">info@coderipple.com</a>
            </p>
          </div>
          <div className="d-flex gap-3">
            <a href="">
              {" "}
              <span>
                <Facebook size={20} />
              </span>
            </a>
            <a href="">
              {" "}
              <span>
                <Twitter size={20} />
              </span>
            </a>
            <a target="_blank" href="http://instagram.com">
              <span>
                <Instagram size={20} />
              </span>
            </a>
            <a href="">
              <span>
                <Linkedin size={20} />
              </span>{" "}
            </a>

            <Link to={"adminLogin"}>
              <span>
                <User></User>
              </span>
            </Link>
          </div>
        </div>

        <nav className="navbar navbar-expand-lg navbar-light">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              CodeRipple
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link " aria-current="page" to={"/"}>
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to={"/about"}>
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to={"service"}>
                    Services
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to={"blog"}>
                    Blog
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link "
                    to={"contact"}
                    tabIndex="-1"
                    aria-disabled="true"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
              {isLogin ? (
                <>
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <Link className="nav-link" to={"registration"}>
                        Registration
                      </Link>
                    </li>
                  </ul>
                  <button className="btn btn-danger" onClick={logoutUser}>
                    <Link
                      className="nav-link"
                      tabIndex="-1"
                      aria-disabled="true"
                    >
                      Logout
                    </Link>
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn-info">
                    <Link
                      className="nav-link "
                      to={"sign"}
                      tabIndex="-1"
                      aria-disabled="true"
                    >
                      Sign Up/ Sing In
                    </Link>
                  </button>
                </>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
export default Navbar;
