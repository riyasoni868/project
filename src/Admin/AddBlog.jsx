import React, { useState } from "react";

function AddBlog() {
  let [imagePath, setImagePath] = useState(null);
  let [postBy, setPostBy] = useState("");
  let [postOn, setPostOn] = useState("");
  let [description, setDescription] = useState("");
  let [title, setTitle] = useState("");
  async function imagePathHandel(e) {
    let path = e.target.files[0];
    try {
      let formData = new FormData();
      formData.append("file", path);
      formData.append("upload_preset", "imagesDemo");
      let res = await fetch(
        "https://api.cloudinary.com/v1_1/dlu1a4nh7/image/upload",
        {
          method: "post",
          body: formData,
        }
      );
      let data = await res.json();
      setImagePath(data.secure_url);
    } catch (error) {
      console.log(error);
    }
  }

  async function handelBlog(e) {
    e.preventDefault();
    try {
      let res = await fetch("http://localhost:4000/api/addBlog", {
        method: "post",
        body: JSON.stringify({ title, description, imagePath, postBy, postOn }),
        headers: {
          "content-Type": "application/json",
        },
      });
      let data = await res.json();
      alert(data.msg);
      
      setImagePath(null)
      setPostBy("")
      setPostOn("")
      setDescription("")
      setTitle("")
    } catch (error) {
      console.log(error)
      alert("server Error !")
    }

  }

  return (
    <div className="col-md-10 mt-3">
      <div className=" border px-3 py-3 shadow-lg rounded">
        <h1 className="text-center"> Add Blog</h1>
        <form
          action=""
          className="d-flex flex-column gap-3"
          onSubmit={handelBlog}
        >
          <input
            type="file"
            className=" form-control"
            onChange={imagePathHandel}
          />
          <div>
            <label htmlFor="" className="">
              {" "}
              Enter Title :{" "}
            </label>
            <input
              type="text"
              className=" form-control"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
            />
          </div>
          <div>
            <label htmlFor="" className="">
              {" "}
              Post by{" "}
            </label>
            <input
              type="text"
              value={postBy}
              onChange={(e) => {
                setPostBy(e.target.value);
              }}
              className=" form-control"
            />
          </div>
          <div>
            <label htmlFor="" className="">
              {" "}
              Post on{" "}
            </label>
            <input
              type="date"
              className=" form-control"
              value={postOn}
              onChange={(e) => {
                setPostOn(e.target.value);
              }}
            />
          </div>

          <div>
            <label htmlFor="" className="">
              {" "}
              Add Description{" "}
            </label>
            <textarea
              name=""
              id=""
              className="form-control"
              rows="6"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}
            ></textarea>
          </div>
          <button className="btn btn-dark"> Add Blog </button>
        </form>
      </div>
    </div>
  );
}

export default AddBlog;
