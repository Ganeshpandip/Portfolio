import React from 'react'
import './About.css'
import { FaLessThan, FaGreaterThan,FaBuffer,FaDatabase,FaMobileAlt } from "react-icons/fa";
import { MdMemory } from "react-icons/md";
import { SiMongodb } from "react-icons/si";
import { GrTechnology } from "react-icons/gr";
import { GiElectric } from "react-icons/gi";

function About() {
  return (
    <>
        <div className="container-fluid about-page">
            <div className="container    d-flex align-items-center justify-content-center flex-column">
                <h1 data-aos="fade-down" data-aos-easing="linear"
     data-aos-duration="1000" className='h4 text-info'> SYSTEM_PROFILE </h1>
                <h1 data-aos="fade-up" data-aos-easing="linear"
     data-aos-duration="1000" className='text fw-bolder display-4 mt-3'> <span className='text-info'><FaLessThan /></span>ABOUT_ME /<span className='text-info'><FaGreaterThan /></span></h1>
                <div className="container w-75 mt-3">
                    <h1 className='h5'>Recent Computer Science graduate with a strong foundation in full-stack web development.
                     Skilled in modern frameworks and technologies such as React, Node.js, Express, and MongoDB. </h1>
                    <h1 className='h5 mb-4'> Capable of designing, developing, and deploying web applications from scratch.
                     Looking for an opportunity to apply my technical and collaborative skills in a growth-oriented company.</h1>
                     
                </div>
            </div>
            <div className="row  w-100 p-2 h-75 justify-content-center gap-3 mt-5">
                <div data-aos="fade-right" data-aos-easing="linear"
     data-aos-duration="1000" className="col-11 col-md-5  p-3 border rounded border-info">
                     <h1 className='text-info h2'><MdMemory /> <span className='text-light'>Core Specialties</span></h1>
                     <div className="container core-dtl mt-4 p-2">
                        <h1 className='iconss h4 text-light p-1 color2'><FaBuffer /></h1>
                        <h1 className='d-inline h5 text-light ms-1 '>FRONTEND DEVELOPMENT</h1>
                        <p className='ms-5 text-secondary'>Modern React applications, responsive UI/UX <br /> design, and interactive user experiences.</p>
                        
                     </div>
                     <div className="container core-dtl mt-4 p-2">
                        <h1 className='iconss h4  text-light p-1 color1'><FaDatabase /></h1>
                        <h1 className='d-inline h5 text-light ms-1 '>BACK DEVELOPMENT</h1>
                        <p className='ms-5 text-secondary'>Robust server architectures, REST APIs, and <br />database design optimization.</p>
                        
                     </div>
                     <div className="container core-dtl mt-4 p-2">
                        <h1 className='iconss h4 color3 text-light p-1 '><FaMobileAlt /></h1>
                        <h1 className='d-inline h5 text-light ms-1 '>WEB DEVELOPMENT</h1>
                        <p className='ms-5 text-secondary'>"MERN stack web development with modern React frontend, robust Node.js backend, and responsive, user-focused design.</p>
                       
                     </div>
                     <div className="container core-dtl mt-4 p-2">
                        <h1 className='iconss h4 color4 text-light p-1 '><SiMongodb /></h1>
                        <h1 className='d-inline h5 text-light ms-1 '>DATABASE </h1>
                        <p className='ms-5 text-secondary'>"Experience in modeling and managing databases like MongoDB for full-stack React applications with a strong focus on performance and data integrity."</p>
                        
                     </div>


                </div>
                <div className="col-11 col-md-5  p-3  ">
                    <div data-aos="fade-left" data-aos-easing="linear"
     data-aos-duration="1000" className="row   border border-info ms-2 pb-4 pt-4 ps-2 rounded ">
                        <h1 className='h4 text-light'> <span><GrTechnology /></span>Technology Proficiency</h1>
                        <h1 className='h6  text-light mt-3'>React.js</h1>
                        <div  className="progress  ">
                       <div className="progress-bar r-bar  bg-info " role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                        <h1 className='h6 text-light mt-3 '>Express.js</h1>
                        <div  className="progress    ">
                       <div className="progress-bar e-bar" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                        <h1 className='h6 text-light mt-3'>Node API</h1>
                        <div  className="progress  ">
                       <div className="progress-bar  n-bar " role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                        <h1 className='h6 text-light mt-3'>Bootstrap</h1>
                        <div  className="progress   ">
                       <div className="progress-bar   b-bar " role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                        <h1 className='h6 text-light mt-3 mb-3'>MongoDb</h1>
                        <div  className="progress  ">
                       <div className="progress-bar me-5 m-bar" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                        
                    </div>
                    <div data-aos="fade-left" data-aos-easing="linear"
     data-aos-duration="1000" className="row  w-100 border border-info mt-4 ms-2 rounded">
                        <h1 className='h4 text-light mt-4 text-uppercase'> <span><GiElectric /></span> mission statement</h1>
                        <h1 className='h6 st-tag'>"As a passionate Frontend Developer, my mission is to craft intuitive, accessible, and responsive user interfaces that bring ideas to life on the web. I aim to combine creativity with code to deliver seamless digital experiences that meet both user needs and business goals. Through continuous learning and a commitment to clean, maintainable code, I strive to contribute to innovative projects that shape the future of web interaction."</h1>
                   

                    
                        
                    </div>

                </div>
            </div>



        </div>

    
    </>
  )
}

export default About