import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Hero from "../components/Hero"
function BlogDescription() {
  let param = useParams();
  let blogId = param.blogId;
  let [blog, setBlog] = useState({});
  useEffect(() => {
    fetch(`http://localhost:4000/api/getBlogById/${blogId}`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch((error) => console.log(error));
  }, []);

console.log(blog)
  return (
    <div>
      <Hero title={blog.title} ></Hero>
      <div className="container mt-5">
        <div className="row p-5">
          <div class="">
            <img src={blog.imagePath} class="card-img-top w-50"  alt="..." />
            <div class="card-body">
            <br />
            <div className=" d-flex gap-5">
              <h5 className=" text-black-50"> Post By :  <span className="text-primary">{blog.postBy}</span></h5>
              <h5 className=" text-black-50"> Post On :  <span className="text-primary">{blog.postOn && blog.postOn.split("T")[0]}</span></h5>
            </div>
              <hr />
              <h3 class="card-title mb-3">{blog.title}</h3>
              <p class="card-text text-black-50">
                {blog.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogDescription;
