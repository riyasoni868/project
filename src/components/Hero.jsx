import React from 'react'
function Hero(props) {
  return (
    <div className="aboutBgImg">
        <div className=" position-relative text-center">
          <h1 className="text-white">{props.title}</h1>
          <p className="p-text">{props.desc}</p>
        </div>
      </div>
  )
}

export default Hero
