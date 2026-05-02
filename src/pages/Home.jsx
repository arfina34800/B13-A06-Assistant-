import Products from "../components/Products";
import Stats from "../components/Stats"; 
import Banner from "../components/Banner";
import Navbar from "../components/Navbar";
import { useState } from "react";
import Gets from "../components/Gets";
import Simple from "../components/Simple";
import Ready from "../components/Ready";
import Footer from "../components/Footer";



const Home = () => {
    const [carts, setCarts]= useState([]);
    return (
        <div>
   
      <Navbar carts={carts}/>
          <div className="px-32">
          <Banner/>
          <div>
              <Stats/>
          </div>
           <Products carts={carts} setCarts={setCarts}/>
      
          </div>
            <Gets/>
            <Simple/>
            <Ready/>
            <Footer/>
        </div>
    );
};


export default Home;
