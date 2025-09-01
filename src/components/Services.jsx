
import React from 'react'
import "./Services.css";
import {assets} from "../assets/assets";



const services = () => {

  return (

    <div className='service'>
        
      <h1 className='service-header'>Our Services</h1> 

<div className='services-header-logos'>

    <div className='services-wrapper'>

<img src = {assets.home} alt = "" className='home' />

<h3 className='home-des'>Home Interior and Furnishing</h3>
</div>


  <div className='services-wrapper'>
<img src = {assets.office} alt = "" className='office'/>

<h3 className='office-des'>Office Interior and Furnishing</h3>
</div>



 <div className='services-wrapper'>
<img src = {assets.modular} alt = "" className='modular'/>

<h3 className='modular-des'>Modular Furnishing</h3>
</div>

    </div>

</div>

    
  )
}

export default services

