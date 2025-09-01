import React from 'react'
import "./Customer.css";
import {assets} from "../assets/assets";


const Customer = () => {
  return (
    <div>

        <h1> Customers Love Amenify </h1>
    

    <div className='cards'>
      <div className='card'>
        <img src = {assets.abhi} alt = "" className = "abhi-img" />
        <p>Abhi &#9733; &#9733; &#9733; &#9733; &#9733;</p>
        <br/>
        <p>"Great workmanship – helped transform my apartment<br/> at Godrej Woods. Special thanks to Shashank<br/> Srivastava and Sameer Kumar for ensuring that<br/> everything fell into place. Highly recommended!"</p>
      </div>

      <div className='card'>
        <img src = {assets.school} alt = ""  className='school-img'/>
        <p>TSWY Playschool &#9733; &#9733; &#9733; &#9733; &#9733;</p>
        <br/>
        <p>"The Amenify team brought our Sriram Wonder <br/> Years Preschool to life exactly as we'd imagined, <br/>prioritizing safety and security for the children. <br/>Parents are amazed by our beautiful spaces, <br/>especially the multipurpose and role-play rooms. <br/>A massive thank you to Amenify for<br/> this wonderful transformation!"</p>
      </div>

<div className='card'>
  <img src = {assets.ayush} alt = "" className='ayush-img'/>
        <p>Ayush &#9733; &#9733; &#9733; &#9733; &#9733;</p>
        <br/>
        <p>“Turning my 3BHK into a peaceful home was my main goal, <br/>and Amenify nailed it. <br/>If you're looking for an end-to-end solution <br/> and want a team that truly brings your vision to life, <br/>you can blindly trust AMENIFY with your project.”</p>
</div>

    </div>
    
</div>
  )
}

export default Customer