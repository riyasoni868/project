import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function UpdateBlog() {

  const [blog, setBlog] = useState({
    title: "",
    postBy: "",
    postOn: "",
    description: "",
    imagePath: ""
  });

  const { id } = useParams();

  // Get Blog By ID
  async function getBlogById() {
    try {
      let res = await fetch(`http://localhost:4000/api/getBlogById/${id}`);
      let data = await res.json();
      setBlog(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getBlogById();
  }, []);

  // Upload Image
  async function imagePathHandel(e) {
    let path = e.target.files[0];

    try {
      let formData = new FormData();
      formData.append("file", path);
      formData.append("upload_preset", "imagesDemo");

      let res = await fetch(
        "https://api.cloudinary.com/v1_1/dlu1a4nh7/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      let data = await res.json();

      setBlog({ ...blog, imagePath: data.secure_url });

    } catch (error) {
      console.log(error);
    }
  }

  // Handle Input
  function handelInput(e) {
    let { name, value } = e.target;
    setBlog({ ...blog, [name]: value });
  }

  // Update Blog
  async function handelBlog(e) {
    e.preventDefault();

    try {
      let res = await fetch(`http://localhost:4000/api/updateBlog/${id}`, {
        method: "PUT",
        body: JSON.stringify(blog),
        headers: {
          "Content-Type": "application/json",
        },
      });

      let data = await res.json();
      alert(data.msg);

    } catch (error) {
      console.log(error);
      alert("Server Error !");
    }
  }

  return (
    <div className="col-md-10 mt-3">
      <div className="border px-3 py-3 shadow-lg rounded">

        <h1 className="text-center">Update Blog</h1>

        <form
          className="d-flex flex-column gap-3"
          onSubmit={handelBlog}
        >

          <input
            type="file"
            className="form-control"
            onChange={imagePathHandel}
          />

          <div>
            <label>Enter Title :</label>
            <input
              type="text"
              className="form-control"
              value={blog.title}
              name="title"
              onChange={handelInput}
            />
          </div>

          <div>
            <label>Post by</label>
            <input
              type="text"
              value={blog.postBy}
              name="postBy"
              onChange={handelInput}
              className="form-control"
            />
          </div>

          <div>
            <label>Post on</label>
            <input
              type="date"
              className="form-control"
              name="postOn"
              value={blog.postOn}
              onChange={handelInput}
            />
          </div>

          <div>
            <label>Add Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="6"
              value={blog.description}
              onChange={handelInput}
            ></textarea>
          </div>

          <button className="btn btn-dark">
            Update Blog
          </button>

        </form>

      </div>
    </div>
  );
}

export default UpdateBlog;