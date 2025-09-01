
import React from 'react'
import "./Header.css";
import {assets} from "../assets/assets";


const Header = () => {
  return (

    <div className='header'>


<h1 className='header-first'>Luxury Smart Interiors</h1>

<div className='header-body'>
<div className='room-logo'>
<img src = {assets.room} alt = "" className='room' />
</div>



<div className='form'>
<form>
    <label for = "text">Full Name (required) </label>
    <br/>
    <input type = "text" />
    <br/>
 <label for = "mail">Email (required) </label>
 <br/>
    <input type = "mail" />
    <br/>

     <label for = "number">Phone (required) </label>
     <br/>
    <input type = "number" />
    <br/>

    <label for = "Source" placeholder = "Select an option">Source</label>
    <br/>
    <select>
    <option>Website</option>
      <option>Email</option>
        <option>SMS</option>
          <option>Reference</option>
            <option>Google</option>
              <option>Whatsapp</option>
                <option>Facebook</option>
                  <option>Other</option>
            </select>

            <br/>
<label>Budget (required) </label>
<br/>
<select>
    <option>3-5 LAKH</option>
    <option>5-10 Lakh</option>
    <option>10-15 lakh</option>
    <option>15 lakh+</option>
</select>

<br/>
<br/>

<button>Free Estimate</button>

</form>
</div>
</div>

    
    </div>
  )
}

export default Header