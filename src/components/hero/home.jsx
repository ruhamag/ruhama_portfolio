 import { useState } from 'react';
import './home.css';
 import AnchorLink from "react-anchor-link-smooth-scroll";

 const Home = ()=> {

   const[menu,setMenu]=useState("")

    return(
        <div id='home' className='home'>
        <div className='home-h1'>
            <h1>Hi I'M Ruhama</h1>
        </div>
        <div>
            <h1> Welcome To My Portfolio</h1>
        </div> 
        <div className='home-paragraph'>
            <p>I’m Ruhama, an aspiring UI/UX designer and frontend developer with a growing interest in digital marketing. My goal is to design engaging experiences and connect ideas with people through both design and strategy</p>
        </div>
        <div className='home-buttons'>
          <button className='connect'><AnchorLink className="anchor-button" href="#contact" offset={50}><p onClick={()=>setMenu("contact")}>Connect With Me</p></AnchorLink></button>
          <a href='/cv.pdf' download="ruhama's-cv.pdf" className='download'>Download CV</a>
        </div>

         
        </div>
    )
 }

 export default Home;