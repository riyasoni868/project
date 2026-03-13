import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";

function BlogPage() {
   let [blogData , setBlogData] =  useState([])
useEffect(()=>{
   fetch("http://localhost:4000/api/allblog")
   .then((res)=> res.json())
   .then(data => setBlogData(data.allBlog))
   .catch(error=> console.log(error))
} , [])
  // let blogData = [
  //   {
  //     id: 1,
  //     img: img1,
  //     title: "5 Emerging Trends in Cloud Computing",
  //     postBy: "Rahul Sharma",
  //     date: "July 1, 2025",
  //     desc: "Explore how cloud-native solutions, multi-cloud strategies, and serverless architectures are shaping the future of business IT infrastructure.",
  //   },
  //   {
  //     id: 2,
  //     img: p3,
  //     title: "Cybersecurity Tips for Small Businesses",
  //     postBy: "Anjali Mehta",
  //     date: "June 18, 2025",
  //     desc: "Discover essential cybersecurity practices to protect your business from modern threats like phishing, ransomware, and data breaches.",
  //   },
  //   {
  //     id: 3,
  //     img: p2,
  //     title: "The Power of AI in Web Development",
  //     postBy: "Karan Verma",
  //     date: "June 5, 2025",
  //     desc: "Learn how artificial intelligence is revolutionizing user experience, design automation, and personalized web interactions.",
  //   },
  //   {
  //     id: 4,
  //     img: p1,
  //     title: "Why Every Startup Needs a DevOps Strategy",
  //     postBy: "Nikita Rao",
  //     date: "May 27, 2025",
  //     desc: "Implementing DevOps in early stages can boost product stability, improve collaboration, and speed up release cycles.",
  //   },
  //   {
  //     id: 5,
  //     img: p4,
  //     title: "Choosing the Right Tech Stack for Your Project",
  //     postBy: "Siddharth Jain",
  //     date: "May 10, 2025",
  //     desc: "Not sure whether to use React, Angular, or Vue? Learn how to choose the right tech stack based on your goals and team expertise.",
  //   },
  //   {
  //     id: 6,
  //     img: p1,
  //     title: "Digital Transformation for Traditional Businesses",
  //     postBy: "Priya Kulkarni",
  //     date: "April 20, 2025",
  //     desc: "Find out how legacy businesses are leveraging technology to digitize operations and reach broader audiences.",
  //   },
  // ];
console.log(blogData)
  return (
    <div>
      <Hero title={"Blog Page"} desc={"Insights & Innovations in Technology"} />
      <div className="container my-4">
        <div className="row gap-5 d-flex justify-content-center">
          {blogData.map((val) => (
            <div className="col-md-3 mb-4 shadow pt-2" key={val._id}>
              <img src={val.imagePath} alt="" width={"100%"} />
             
              <h6 className="mt-2"> 
                <Link to={`/blogDescription/${val._id}`} className="text-decoration-none ">
                  {val.title} 
                </Link>
              </h6>
              <p>
                <span className="p-text f-text">{val.postBy} • </span>
                <span className="p-text f-text">{val.postOn.split("T")[0]} • </span>
                <span className="text-primary f-text">Technology</span>
              </p>
              <p className="text-black-50">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogPage;
