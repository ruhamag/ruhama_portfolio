import React from "react";
import Navbar from "./components/nav-bar/nav-bar";
import Home from "./components/hero/home";
import About from "./components/aboutMe/aboutMe";
import Skills from "./components/skills/skills";
import Contact from "./components/contact/contact";
import Footer from "./components/footer/footer";

function App() {
  return (
    <div >
     <Navbar /> 
     <Home /> 
     <About />
     <Skills/>
     <Contact/>
     <Footer/>
    </div>
  );
}

export default App;
