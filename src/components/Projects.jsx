import React from 'react'
import './Projects.css'

function Projects() {
    const project =[
            {
                title: "E-commerce website",
                img: "https://images.pexels.com/photos/33342687/pexels-photo-33342687.jpeg",
                desc: "This is a restaurant website built using ReactJS, HTML, CSS, and Bootstrap for the frontend. The website features an interactive menu, restaurant details, and various sections that provide users with a seamless browsing experience.",
                src:"https://github.com/Ganeshpandip/E-commerce-in-React.js-and-Boostrap",
                view:"https://ganeshpandip.github.io/E-commerce-in-React.js-and-Boostrap/"
            },
                  {
                title: "Memory Game",
                img: "https://images.pexels.com/photos/1365795/pexels-photo-1365795.jpeg",
                desc: "Fun and simple memory game, like the one from Super Mario 3, made with plain JavaScript.",
                src:"https://github.com/Ganeshpandip/Memory-Game-in-java-scirpt",
                view:"https://ganeshpandip.github.io/Memory-Game-in-java-scirpt/"
            },
                      {
                title: "Blog",
                img: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg",
                desc: "Welcome to Blogify, a user-friendly blogging platform built on the MERN stack. Enjoy reading and searching for blogs without signing in.",
                src:"https://github.com/Ganeshpandip/Blog",
                view:"#"
            },
                      {
                title: "Todo List",
                img: "https://images.pexels.com/photos/6192123/pexels-photo-6192123.jpeg",
                desc: "A simple yet fully functional task management web application built to demonstrate fundamental CRUD operations (Create, Read, Update, Delete). This project focuses on clean UI/UX, responsive design, and state management.",
                src:"https://github.com/Ganeshpandip/Todo-list",
                view:"#"
            },
                      {
                title: "RPC-Game in-Javascript ",
                img: "https://images.pexels.com/photos/194511/pexels-photo-194511.jpeg",
                desc: "A classic Rock-Paper-Scissors game built using HTML, CSS, and JavaScript. The player competes against a computer opponent with randomized choices and score tracking.",
                src:"https://github.com/Ganeshpandip/Rock-Paper-Scissor-in-Javascript",
                view:"https://ganeshpandip.github.io/Rock-Paper-Scissor-in-Javascript/"
            },
              {
                title: "using bootstrap website",
                img: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg",
                desc: "Always design with a mobile-first approach, focusing on smaller screen sizes first and progressively enhancing the experience for larger devices",
                src:"https://github.com/Ganeshpandip/Ganesh_Squbadive",
                view:"https://ganeshpandip.github.io/Ganesh_Squbadive/"
            },
                
                
                
    ]


  return (
    <>
        <div className="container-fluid project-page ">
            <div className="row align-items-center justify-content-center ">
                {project.map((items)=>(
                <div  data-aos="fade-up" 
     data-aos-duration="1000"   className="col-11 col-md-5 col-lg-4 mt-5 ">
                    <div class="card" >
                        <img src={items.img} class="card-img-top" alt="..."/>
                        <div class="card-body card1">
                            <h5 class="card-title">{items.title}</h5>
                            <p class="card-text">{items.desc}</p>
                            <a href={items.src} class="btn btn-primary ms-2">source</a>
                            <a href={items.view} class="btn btn-primary ms-2">View</a>
                        </div>
                        </div>

                </div>
                ))}
            </div>

        </div>
    </>
  )
}

export default Projects