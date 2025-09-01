import React from 'react'
import "./App.css";
import Navbar from  "./components/Navbar";
import Header from "./components/Header";
import Patented from "./components/Patented";
import Services from "./components/Services";
import Customer from "./components/Customer";
import Happy from "./components/Happy";
import Walkthroughs from  "./components/Walkthroughs";
import Recognized from "./components/Recognized";
import Footer from "./components/Footer";



const App = () => {
  return (
    <div>
<Navbar />
<Header />
<Patented />
<Services />
<Customer />
<Happy />
<Walkthroughs />
<Recognized />
<Footer/>
      
    </div>
  )
}

export default App