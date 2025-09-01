
import React from 'react'
import "./Walkthroughs.css";
import ReactPlayer from 'react-player';




const Walkthroughs = () => {
  return (
    <div>

        <h1>Project Walkthroughs
 </h1>
        

        <div className='walk-body'>

            <div className='walk-wrapper'>
                  <ReactPlayer src='https://youtu.be/vSr2bLkyVeo?si=OmMI79EMhiYDxZmD' className='walks' />
                  <h3>3BHK Home Interior, Noida</h3>
<p className='walk p'>Urban Living, Elevated</p>
            </div>


 <div className='walk-wrapper'>
                  <ReactPlayer src='https://youtu.be/iwspzpA0Dmw?si=9c9q6IrySzRv4Wea' className='walks' />
                  <h3>3BHK Home Interior, Noida</h3>
<p>Your Story, Our Design</p>
            </div>


 <div className='walk-wrapper'>
                  <ReactPlayer src='https://youtu.be/V_ZgETneGZk?si=8w74u5Ovmz1-Kv6x' className='walks' />
                  <h3>Playschool Interior, Gurugram</h3>
<p>Luxury Designed for Life</p>
            </div>

        </div>
        
        
        </div>
  )
}

export default Walkthroughs