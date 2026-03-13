import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
function ViewBlog() {
    let [allBlog, setAllBlog ] =   useState([])

  async function getAllData() {
    try {
        let res = await fetch("http://localhost:4000/api/allBlog");
        let data = await res.json();
        setAllBlog(data.allBlog)
        
    } catch (error) {
        console.log(error)
        alert(error)
    }
  }

  useEffect(()=>{
    getAllData()
  } , [])

  function deleteBlog(e){
     let _id  =   e.target.id
    fetch(`http://localhost:4000/api/deleteBlog/${_id}`)
      .then((res) => res.json())
      .then((data) => alert(data.msg))
      .catch((error) => alert(error));
      getAllData()
  }

  return (
    <div className="col-md-10">
      <h1 className="text-center mt-4"> View Blog</h1>

       <table className="table table-hover">
        <thead>
          <tr>
            <th>Sr</th>
            <th>Title </th>
            <th>Description </th>
            <th>Image</th>
            <th>Post By</th>
            <th>Post on</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
            {
                allBlog.map((val , idx)=>{
                        return(
                            <tr key={idx}>
                                <th>{idx + 1}</th>
                                <th>{val.title}</th>
                                <th>{val.description}</th>
                                <th><img src={val.imagePath} alt="" width={100}/></th>
                                <th>{val.postBy}</th>
                                <th>{val.postOn.split("T")[0]}</th>
                                <th>
                                    <button className="btn btn-danger" id={val._id} onClick={deleteBlog}> Delete</button>
                                    <Link to={`/admin/updateBlog/${val._id}`}>
                                    <button className="btn btn-primary mx-3 "> Update</button>
                                    </Link>
                                </th>
                            </tr>
                        )                    
                })
            }
        </tbody>
      </table>
    </div>
  );
}

export default ViewBlog;
