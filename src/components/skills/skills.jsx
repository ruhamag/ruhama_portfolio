import './skills.css';

const Skills = ()=> {
    return(
       <div id='skills' className='skills'>
        <div className='skills-title'>
             <h1>My Skills</h1>
             <p>Some skills am Currently developing</p>
        </div>
        <div className='skills-content'>
        <h2>Programming languages & Frameworks</h2>  
         <div className='skills-box'><p>HTML&CSS</p><hr style={{width:"45%"}}/></div>
         <div className='skills-box'><p>JavaScript</p><hr style={{width:"20%"}}/></div>
         <div className='skills-box'><p>React</p><hr style={{width:"20%"}}/></div>
         <div className='skills-box'><p>C++</p><hr style={{width:"15%"}}/></div>
         <h2>Software</h2>
         <div className='skills-box'><p>VS Code</p><hr style={{width:"30%"}}/></div>
         <div className='skills-box'><p>Figma</p><hr style={{width:"40%"}}/></div>
        </div>
       

       </div>
    )
}

export default Skills