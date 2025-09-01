
import "./Navbar.css";
import {assets} from "../assets/assets";



const Navbar = () => {
  return (
    <div>
        
        <div className='navbar'>

          <img src = {assets.logo} alt = "" className='logo' />

            <ul className='navbar-menu'>
             <li><a href = "#">Product Catalog</a></li>
             <li><a href = "#">Our Services</a></li>
            <li><a href = "#">Blog</a></li>
            </ul>


<div className='navbar-right'>
  <img src = {assets.instagram} alt = "" />
  <img src = {assets.linkedin} alt = "" />
  <img src = {assets.twitter} alt = "" />
  <img src = {assets.facebook} alt = "" />

  <button>Login</button>
</div>


        </div>
        </div>
  )
}

export default Navbar