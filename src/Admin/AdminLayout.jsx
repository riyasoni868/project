import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
function AdminLayout() {
  return (
    <div className="container" style={{height : "100vh"}}>
      <div className="row">
        <Sidebar></Sidebar>
        <Outlet></Outlet>
      </div>
    </div>
  );
}

export default AdminLayout;
