import './aboutMe.css';
import {Github , Linkedin, Instagram} from "lucide-react";

const About = ()=> {
    return(
        <div id='about' className='about'>
           <h1 className='about-title'>About Me</h1>
           <div className='who'><h1>Who am I ?</h1></div>
           <div className='about-content'>
             
             <div className='about-me'>
              <p> Hi,let me tell you somethings about myself. I’m Ruhama an Information Science student with a growing passion for UI/UX design, frontend development, and digital marketing.<br /> I enjoy creating clean, user-friendly designs and learning how to bring them to life with code.<br/> My goal is to merge design and marketing to build digital experiences that are both engaging and impactful.<br/> Outside of tech, I love exploring creative ideas and sharing my learning journey.<br/>I aim to grow into a role where I can combine design and marketing to create impactful digital experiences.</p>
             </div>
             <div className='personal-info'>
                <ul>
                    <li>Full Name : Ruhama Getahun</li>
                    <li>Date of Birth : Feb 24,2005</li>
                    <li>Address : Addis Ababa,Ethiopia</li>
                    <li>Education : Addis Ababa University</li>
                    <li>Phone Number : +251 934343520</li>
                    <div className="personal-socials">
                       <a href='https://www.instagram.com/ruhal_ina?igsh=MWVrdGNmNXlqcGgyNg%3D%3D&utm_source=qr' target='_blank'>
                       <Instagram className='instagram'/>
                       </a>
                       <a href='https://www.linkedin.com/in/ruhama-getahun-638a12338?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app' target='_blank'>
                        <Linkedin className='linkedin'/>
                       </a>
                       <a href='https://github.com/ruhamag' target='_blank'>
                        <Github className='github' />
                       </a>
                    </div>
                </ul>
             </div>
           </div>
        </div>
    )
}

export default About;