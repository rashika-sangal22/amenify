
import React from 'react'
import "./Patented.css";
import {assets} from "../assets/assets";



const Patented = () => {
  return (

    <div className='patented'>

            <h1 className ='patented-header'>Patented Technology</h1>


            <div className='patented-body'>
                <div className = 'patented-logo'>

<img src = {assets.patented} alt = "" className='patented-logo-img' />
                </div>

<div className='patented-text'>
<h2>Experience your space before building:</h2>
<p>1. AI driven customer profiling and first set of designs.</p>
<p>2. Virtual reality driven interact-able 3D space.</p>
<p>3. Augmented reality driven design finalization.</p>
<p>4. 3D Camera on-site to capture daily updates.</p>
<p>5. Amenify Operator Portal for daily updates.</p>
<p>6. In-house team and factory for execution.</p>


<button>Free Estimate</button>

</div>

            </div>


        
        </div>
  )
}

export default Patented