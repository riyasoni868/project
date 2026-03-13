import { BrowserRouter, Routes, Route } from "react-router-dom"

import LoginContextProvider from "./context/LoginContextProvider"

import Layout from "./pages/Layout"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import BlogPage from "./pages/BlogPage"
import Service from "./pages/Service"
import Registration from "./pages/Registration"
import AdminLogin from "./Admin/AdminLogin"
import Sign from "./pages/Sign"
import Login from "./pages/Login"
import BlogDescription from "./pages/BlogDescription"

import AdminLayout from "./Admin/AdminLayout"
import AdminHome from "./Admin/AdminHome"
import ViewContact from "./Admin/ViewContact"
import ViewBookings from "./Admin/ViewBookings"
import AddBlog from "./Admin/AddBlog"
import ViewBlog from "./Admin/ViewBlog"
import UpdateBlog from "./Admin/UpdateBlog"

function App() {
  return (
    <BrowserRouter>
      <LoginContextProvider>
        <Routes>

          {/* Website Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="service" element={<Service />} />
            <Route path="registration" element={<Registration />} />
            <Route path="adminLogin" element={<AdminLogin />} />
            <Route path="sign" element={<Sign />} />
            <Route path="login" element={<Login />} />
            <Route path="blogDescription/:blogId" element={<BlogDescription />} />
          </Route>

          {/* Admin Routes */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminHome />} />
            <Route path="contact" element={<ViewContact />} />
            <Route path="viewBooking" element={<ViewBookings />} />
            <Route path="addBlog" element={<AddBlog />} />
            <Route path="viewBlog" element={<ViewBlog />} />
            <Route path="updateBlog/:id" element={<UpdateBlog />} />
          </Route>

        </Routes>
      </LoginContextProvider>
    </BrowserRouter>
  );
}

export default App;