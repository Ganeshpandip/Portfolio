import React from 'react'
import './Skills.css'
import { FaLessThan, FaGreaterThan,FaBuffer,FaDatabase,FaMobileAlt ,FaReact,FaBootstrap, } from "react-icons/fa";
import { FaSquareGit,FaGithub } from "react-icons/fa6";
import { MdMemory } from "react-icons/md";
import { SiMongodb } from "react-icons/si";
import { GrTechnology } from "react-icons/gr";
import { GiElectric } from "react-icons/gi";
import { RiJavascriptLine } from "react-icons/ri";
import { LuDatabase } from "react-icons/lu";
import { WiMoonAltNew } from "react-icons/wi";
import { LiaNode } from "react-icons/lia";
import { FaLink } from "react-icons/fa";
import { IoIosLink } from "react-icons/io";
import { GoDatabase } from "react-icons/go";


function Skills() {
  return (
    <>
    <div className=".container-fluid Skill-page">
        <div className="container d-flex align-items-center justify-content-center flex-column">
            <h1 className='h4 mt-5 text-info'>TECHNOLOGY_MATRIX</h1>
            <h1 className='text fw-bolder display-3 mt-3'>SKILLS & EXPERTISE</h1>
            <h1 className='h5 text-secondary'>MERN Stack Developer | Full Stack JavaScript Engineer
            Building <br /> scalable web applications with MongoDB, Express, React & Node.js.</h1>

        </div>
        <div className="row gap-4 align-items-center justify-content-center p-3  mt-3">
          <div data-aos="fade-right" data-aos-easing="linear"
     data-aos-duration="1500"  className="col-11 col-md-5 col-lg-3  p-2 ps-4 border border-info rounded">
             <h1 className='h4 text-light mt-2 '> <span className='me-2 fd-icon bg-info'><FaBuffer /></span>Frontend development</h1>

              <h1 className='h6 mt-4 text-light'> <span className='pink12 me-2'><FaReact /></span>React</h1>
              <div  className="progress  ">
                    <div className="progress-bar me-5 blue-bar" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
              <h1 className='h6 mt-4 text-light'> <span className='pink2 me-2'><RiJavascriptLine /></span>JavaScript</h1>
              <div  className="progress  ">
                    <div className="progress-bar me-5 blue-bar1" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
              <h1 className='h6 mt-4 text-light '> <span className='pink3 me-2'><FaBootstrap /></span>Bootstrap</h1>
              <div  className="progress mb-3 ">
                    <div className="progress-bar me-5 blue-bar2" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
              
           


          </div>

          <div data-aos="fade-down" data-aos-easing="linear"
     data-aos-duration="1500"  className="col-11 col-md-5 col-lg-3  p-2 ps-4 border border-info rounded">
                <h1 className='h4 text-light'> <span className='me-2 fd-icon green'><LuDatabase /></span>Backend Development</h1>

                <h1 className='h6 mt-4 text-light'> <span className='text-success bg-warning me-2'><WiMoonAltNew /></span>Express</h1>
                <div  className="progress  ">
                      <div className="progress-bar me-5 green-bar" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <h1 className='h6 mt-4 text-light'> <span className='pink2 me-2'><LiaNode /></span>Node.js</h1>
                <div  className="progress  ">
                      <div className="progress-bar me-5 green-bar1" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <h1 className='h6 mt-4 text-light '> <span className='pink3 me-2'><IoIosLink /></span>Rest APIs</h1>
                <div  className="progress mb-3 ">
                      <div className="progress-bar me-5 green-bar2" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                
          </div>

          <div data-aos="fade-left" data-aos-easing="linear"
     data-aos-duration="1500"  className="col-11 col-md-5 col-lg-3  p-2 ps-4 border border-info rounded">
                <h1 className='h4 text-light mt-2 '> <span className='me-2 fd-icon pink'><GoDatabase /></span>Database & service</h1>

                <h1 className='h6 mt-4 text-light'> <span className='pink12 bg-success me-2'><SiMongodb /></span>MongoDb</h1>
                <div  className="progress  ">
                      <div className="progress-bar me-5 pink-bar" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <h1 className='h6 mt-4 text-light'> <span className='pink2 me-2'><FaSquareGit /></span>Git</h1>
                <div  className="progress  ">
                      <div className="progress-bar me-5 pink-bar1" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <h1 className='h6 mt-4 text-light '> <span className='pink3 bg-light text-dark me-2'><FaGithub /></span>Git Hub</h1>
                <div  className="progress mb-3 ">
                      <div className="progress-bar me-5 pink-bar2" role="progressbar"  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                
          </div>

          
          
        </div>
      
            <h1 className=' text-light h3 text-center mt-5 '>Additional Technologies & Tools</h1>
            <div className="container d-flex justify-content-center align-items-center flex-wrap gap-3 mt-5">
                  <button className='btn btn1  rounded '>HTML5</button>
                  <button className='btn  btn1 rounded '>CSS3</button>
                  <button className='btn  btn1 rounded '>VS OCDE</button>
                  <button className='btn  btn1 rounded '>PYTHON</button>
                  <button className='btn  btn1 rounded '>POSTMAN</button>
                  <button className='btn  btn1 rounded '>LINUX</button>
            </div>
            





    </div>
    
    
    </>
  )
}

export default Skills