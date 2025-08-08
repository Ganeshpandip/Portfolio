import React from 'react'
import { MdOutlineContactPage,MdOutlineEmail } from "react-icons/md";
import { FaPhone, FaWhatsapp,FaGreaterThan } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { BiSolidNavigation } from "react-icons/bi";
import { TbHomeSpark } from "react-icons/tb";
import { PiGreaterThanLight } from "react-icons/pi";
import { RiGithubLine } from "react-icons/ri";
import { FaLinkedinIn,FaTwitter } from "react-icons/fa";


import './Contact.css'



function Contact() {
  return (
    <>
        <div className="conatiner-fluid contact-page p-3">
            <h1 className='text text-center mt-3 display-2 fw-bold'>GET IN TOUCH</h1>
            <h1 className='text-light h3 text-center'>I’m open to opportunities — feel free to reach out.</h1>
            <div className="container d-flex  p-2 flex-column align-items-center justify-content-center  mt-5">
                <h1 className='h4 text-light mb-3'> <span className='purple h3 me-1'><MdOutlineContactPage /></span>Contact Information</h1>
                   <div className="row  w-100 p-1 align-items-center justify-content-center box">
                        <div className="col-9 col-lg-4  p-1 mt-4 ">
                           <div className="box  w-100 ">
                               <h1 className='text-info h3 me-3   d-inline'><MdOutlineEmail /></h1>
                            <p className='d-inline ms-2'>EMAIL</p>
                           </div>
                            <h1 className='h5 ms-5 '>ganesh2003730@gmail.com</h1>
                            
                        </div>
                   </div>

                     <div className="row  w-100 p-1 align-items-center justify-content-center box">
                        <div className="col-9 col-lg-4  p-1 mt-4 ">
                           <div className="box  w-100 ">
                               <h1 className='text-success h3 me-3   d-inline'><FaPhone /></h1>
                            <p className='d-inline ms-2'>PHONE</p>
                           </div>
                            <h1 className='h5 ms-5 '>8925091647</h1>
                            
                        </div>
                   </div>

                     <div className="row  w-100 p-1 align-items-center justify-content-center box">
                        <div className="col-9 col-lg-4  p-1 mt-4 ">
                           <div className="box  w-100 ">
                               <h1 className='purple h3 me-3   d-inline'><IoLocationOutline /></h1>
                            <p className='d-inline ms-2'>LOCATION</p>
                           </div>
                            <h1 className='h5 ms-5 '>Chennai,Tamil nadu</h1>
                            
                        </div>
                   </div>

                     <div className="row  w-100 p-1 align-items-center justify-content-center box">
                        <div className="col-9 col-lg-4  p-1 mt-4 ">
                           <div className="box  w-100 ">
                               <h1 className='purple1 h3 me-3   d-inline'><FaWhatsapp /></h1>
                            <p className='d-inline ms-2'>WHATSAPP</p>
                           </div>
                            <h1 className='h5 ms-5 '>8925091647</h1>
                            
                        </div>
                   </div>
            </div>
           <div data-aos="fade-down" data-aos-easing="linear"
     data-aos-duration="1000"  className="container-fluid">
               <div className="row  p-1 align-items-center justify-content-center gap-3">
                  <div className="col-11 col-lg-5  p-1">
                    <h1 className='h3 text fw-bold mb-3'>Ganesh Pandi</h1>
                    <p className='mb-4 text-light'>Motivated MERN Stack Developer with hands-on experience in building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Quick learner, passionate about coding, and eager to contribute to real-world projects in a collaborative environment.</p>

                  </div>
                  <div className="col-11 col-lg-3  p-1 ">
                    <h1 className='h5 text-light '><span className='text-info ms-4'><BiSolidNavigation /></span>Navigation</h1>
                    <ul className='u-list'>
                      <li><span><PiGreaterThanLight /></span> Home</li>
                      <li> <span><PiGreaterThanLight /></span> About</li>
                      <li><span><PiGreaterThanLight /></span> SKills</li>
                      <li><span><PiGreaterThanLight /></span> Project</li>
                      <li><span><PiGreaterThanLight /></span> Contact</li>
                    </ul>

                  </div>
                  <div className="col-11 col-lg-3  p-1 connect ">
                      <h1 className='h5 text-light'>Connect</h1>
                      <div className="box2">
                        
                           <button className='ms-2 h3 b1'><a href="https://github.com/Ganeshpandip/Ganeshpandip"><RiGithubLine /></a></button>
                            <button className='ms-2 h3 b2'><a href="https://www.linkedin.com/in/ganesh-pandi-843817318?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><FaLinkedinIn /></a></button>
                            <button className='ms-2 h3 b3'><a href="#"><FaTwitter /></a></button>
                            <button className='ms-2 mt-2 h3 b4'><a href="#"><MdOutlineEmail /></a></button>
                            
                      </div>
                      <button className='btn2 mt-2 ms-2 text-info b5'><a className='text-info' href="#Home">BACK_TO_TOP</a> </button>

                  </div>
              
               </div>
           </div>


        </div>
    
    </>
  )
}

export default Contact