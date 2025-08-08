import React from 'react'
import './Nav.css'


function Nav() {
  return (
    <>
       
    <nav class="navbar navbar-expand-lg nav-page  "data-aos="fade-down">
  <div data-aos="fade-down" data-aos-easing="linear"
     data-aos-duration="1500" class="container-fluid mt-lg-3">
    <h1 className='text-info ms-lg-5 ps-lg-5  fw-bold h2'>Ganesh Pandi</h1>
    <button class="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon  text-bg-info border  "></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active  text-info ms-lg-5 h1 fw-bold" aria-current="page" href="#Home">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link  text-info ms-lg-5 h1 fw-bold" href="#About">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link  text-info ms-lg-5 h1 fw-bold" href="#skill">Skills</a>
        </li><li class="nav-item">
          <a class="nav-link  text-info ms-lg-5 h1 fw-bold" href="#Project">Project</a>
        </li><li class="nav-item">
          <a class="nav-link  text-info ms-lg-5 h1 fw-bold" href="#Contact">Contact</a>
        </li>
       
        
      </ul>
      <ul class="navbar-nav  mx-auto mb-2 mb-lg-0 d-none d-md-flex ">
        <li class="nav-item">
         <p class="nav-link active text-info ms-1 h1 fw-bold ms-lg-3 ">online</p>
        </li>
        <li class="nav-item">
        <p class="nav-link active text-info ms-1 h1 fw-bold ms-lg-3  ">status : <span className='text-success'>ready</span></p>
        </li>
       
   
      </ul>
     
    </div>
  </div>
</nav>



    
    </>
  )
}

export default Nav