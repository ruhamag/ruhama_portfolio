import React, { useRef, useState } from "react";
import './nav-bar.css';
import AnchorLink from "react-anchor-link-smooth-scroll";
import {Menu, X} from "lucide-react";


const Navbar = ()=> {

    const [menu,setMenu] = useState("home")
    const menuRef = useRef();

    const openMenu = () =>{
        menuRef.current.style.right="0"
    }
    const closeMenu = () =>{
        menuRef.current.style.right="-350px"
    }
    

    return(
        <div className="navbar">
           
              <h1 className="logo">My Portfolio</h1> <Menu className="nav-mob-open" onClick={openMenu}/>
              
           
           <div className="navbar-component">
            
            <ul ref={menuRef}>
                <X className="nav-mob-close" onClick={closeMenu} />
                <li><AnchorLink className="anchor-link" href="#home" ><p onClick={()=>setMenu("home")}>Home</p></AnchorLink> </li>
                <li><AnchorLink className="anchor-link" href="#about" offset={50}><p onClick={()=>setMenu("about")}>About Me</p></AnchorLink></li>
                <li><AnchorLink className="anchor-link" href="#skills" offset={50}><p  onClick={()=>setMenu("sills")}>Skill</p></AnchorLink></li>
                <li><AnchorLink className="anchor-link" href="#contact" offset={50}><p onClick={()=>setMenu("contact")}>Contact</p></AnchorLink></li>
            </ul>
           </div>
           <button className="nav-button"><AnchorLink className="anchor-button" href="#contact" offset={50}><p onClick={()=>setMenu("contact")}>Connect With Me</p></AnchorLink></button>
        </div>
    )
}

export default Navbar