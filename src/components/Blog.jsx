import React from 'react'
import img from "../img/img_1.jpg"
function Blog() {
  return (
    <>
    <div className='container-fluid mt-5 p-5 bg-light'>
        <div className='container p-5'>
            <h1 className='text-center mb-5'> Blog</h1>
            <div className='row'>
              <div className="col-md-4">
                <img src={img} alt="" width={"100%"} />
                <h6><a href="" className=' text-decoration-none'> Create Beautiful Website In Less Than An Hour </a></h6>
                <p><span className='p-text f-text'>Ham Brook •</span>  <span className='p-text f-text'>Jan 18, 2019 •</span>   <span className=' text-primary f-text  '>News</span></p>
                <p className=' text-black-50'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.</p>
                <a href="" className=' text-decoration-none'> Continue Reading...</a>
              </div>
               <div className="col-md-4">
                <img src={img} alt="" width={"100%"} />
                <h6><a href="" className=' text-decoration-none'> Create Beautiful Website In Less Than An Hour </a></h6>
                <p><span className='p-text f-text'>Ham Brook •</span>  <span className='p-text f-text'>Jan 18, 2019 •</span>   <span className=' text-primary f-text  '>News</span></p>
                <p className=' text-black-50'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.</p>
                <a href="" className=' text-decoration-none'> Continue Reading...</a>
              </div>
               <div className="col-md-4">
                <img src={img} alt="" width={"100%"} />
                <h6><a href="" className=' text-decoration-none'> Create Beautiful Website In Less Than An Hour </a></h6>
                <p><span className='p-text f-text'>Ham Brook •</span>  <span className='p-text f-text'>Jan 18, 2019 •</span>   <span className=' text-primary f-text  '>News</span></p>
                <p className=' text-black-50'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.</p>
                <a href="" className=' text-decoration-none'> Continue Reading...</a>
              </div>
            </div>
        </div>      
     </div>      
    </>
  )
}

export default Blog
