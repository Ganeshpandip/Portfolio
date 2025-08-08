import React from 'react'
import './Home.css'
import { FaGithub } from "react-icons/fa6";

function Home() {
  return (
    <>
      <div className="container-fluid home-page p-2 ">
          <div className="container   h-75 d-flex align-items-center justify-content-center flex-column mt-5">
            <h1 data-aos="fade-up" data-aos-easing="linear"
     data-aos-duration="1500" className=' display-3 fw-bolder name mb-2 hover-underline'>GANESH PANDI</h1>
            <h1   className=' h1 fw-bolder name2 mt-4'>FULLSTACK DEVELOPER</h1>
            <h1 className='h5  fw-bold text-secondary mt-3'>Software developer specializing in the MERN stack.</h1>
            <h1 className='h5  fw-bold text-secondary'>Dedicated to creating tailored systems and optimizing build processes.</h1>
            <h1 className='h5  fw-bold text-secondary'> Known for delivering robust solutions and enhancing system performance through innovative problem-solving</h1>
            <div  className="container d-flex justify-content-center mt-4">
                <a className='h5  gitlink1 me-5 p-3' href="https://github.com/Ganeshpandip"> <span className='me-2'><FaGithub /></span>GIT HUB</a>
                <a className='h5  gitlink2 ms-3 p-3' href="">RESUME DOWNLOAD</a>
            </div>
          </div>

          <div className="container bg-success d-flex align-items-center justify-content-center">
              <div class="Strich1">
                <div class="Strich2">
                  <div class="bubble"></div>
                  <div class="bubble1"></div>
                  <div class="bubble2"></div>
                  <div class="bubble3"></div>
                  <div class="bubble4"></div>
                </div>
              </div>
          </div>
          
      </div>
    </>
  )
}

export default Home