
import React from 'react'
import "./Happy.css";
import ReactPlayer from 'react-player'


const Happy = () => {
  return (
    <div>
      <h1> Hear from our Happy Customers</h1>

      <br/>
      
      <p>Real stories from real customers, where thoughtful design meets everyday comfort.</p>

      <div className='players'>

        <div className='player-wrapper'>
          
        <ReactPlayer src='https://youtu.be/2eOUNCvNBSs?si=wZtfeRQFukWs5zRb' className='player' />
        <h3>Playschool Interior, Gururgram</h3>
        
        <p>Imagination Starts Here</p>
        </div>
        

 <div className='player-wrapper'>
        <ReactPlayer src = 'https://youtu.be/14s-QByuMMI?si=pI-yRCTcdpKceLfy' />
        <h3>3BHK Home Interior, Noida</h3>
        
        <p>Where Comfort Meets Luxury</p>
        </div>


<div className='player-wrapper'>
           <ReactPlayer src = 'https://youtu.be/V_ZgETneGZk?si=C7jm9Ue22o-YENm_' />
           <h3>Modular Kitchen, Gurugram</h3>
           
           <p>Smart Storage, Seamless Style</p>
           </div>

 <div className='player-wrapper'>
           <ReactPlayer src = 'https://youtu.be/vSr2bLkyVeo?si=yYqL95tAyLi7V9C_' />
           <h3>2BHK Home Interior, Gurugram</h3>
           
           <p>A Bespoke Abode</p>
           </div>

<div className='player-wrapper'>
<ReactPlayer src = 'https://youtu.be/14s-QByuMMI?si=Xe9kHvv8s2MZakax' />
<h3>3BHK Home Interior, Noida</h3>
<p>Thoughtfully Designed Living</p>
</div>

      </div>
      
      
      
      </div>
  )
}

export default Happy