 import './contact.css';
 import { Mail, MapPin } from "lucide-react";

 const Contact= ()=> {

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "7acdbdc6-2dce-4c42-9d4d-c4ea763992bd");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message)
    }
    event.target.reset();
  };


    return(
      <div id='contact' className='contact'>
            <h1>Get In Touch</h1>
            <div className='contact-section'>
                <div className='contact-left'>
                    <h2>Let's Talk</h2>
                    <p>I'm currently open to opportunities and collaborating on projects to better my sills, so feel free to reach out and connect.</p>
                    
                    <div className='contact-detail flex items-center space-x-2'>
                    <Mail className="w-5 h-5 text-red-500" /><span>ruhamag@icloud.com</span>
                    </div>
                    <div className='contact-detail flex items-center space-x-2'>
                    <MapPin className="w-5 h-5 text-blue-500" /><span>AA,Ethiopia</span>
                    </div>
                
                    
                    
            
                </div>
                <form onSubmit={onSubmit} className='contact-right flex flex-col space-y-3'>
                    <label>Your Name</label>
                    <input  name='name' type='text' placeholder='Enter Your Name' required></input>
                    <label>Your Email</label>
                    <input name='email' type='email' placeholder='Enter Your Email' required></input>
                    <label>Write Your Message</label>
                    <textarea name='message'  rows="8" placeholder='Enter Your Message' required></textarea>
                    <button type='submit' className="contact-submit">Submit now</button>
                </form>
            </div>
      </div>
    )
 }

 export default Contact;