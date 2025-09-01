
import React from 'react'
import "./Recognized.css";
import {assets} from "../assets/assets";



const Recognized = () => {
  return (
    <div>

        <h1>Recognized By</h1>

        <div className='news-body'>

        <div className='news-wrapper'>
          <img src = {assets.ANI} alt = "" className = "ani" />
          <p>ANI</p>
        </div>


        <div className = "news-wrapper">
          <img src = {assets.hin} alt = "" className='hin' />
          <p>Hindustan Times</p>
        </div>


<div className = "news-wrapper">
  <img src = {assets.pnn} alt = "" className='pnn' />
  <p>PNN Digital</p>
</div>


<div className = "news-wrapper">
  <img src = {assets.R} alt = "" className='r'/>
  <p>The Print</p>
</div>


<div className = "news-wrapper">
<img src = {assets.silicon} alt = "" className='silicon' />
<p>Silicon India</p>
</div>


<div className = "news-wrapper">
  <img src = {assets.tribune} alt = "" className='tri' />
  <p>The Tribune</p>
</div>


<div className = "news-wrapper">
  <img src = {assets.tycoon} alt = "" className='tycon' />
  <p>Tycoon Insight</p>
</div>
        
 
    </div>

    </div>
  )
}

export default Recognized