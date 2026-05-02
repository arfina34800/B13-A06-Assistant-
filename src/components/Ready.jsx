import React from "react";
const Ready =()=>{
    return(
        <div className="bg-indigo-700 text-white py-28 px-6 text-center mt-20">
                
           <h1 className="text-5xl font-bold text-center mt-10"> Ready to Transform Your Workflow?</h1> 
        
         <p className="mt-6 text-gray-200 max-w-2xl mx-auto leading-7">
        Join thousands of professionals who are already using DigiTools
        to work smarter.
        <br />
        Start your free trial today.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-10">
        
        <button className="bg-white text-purple-700 font-semibold px-7 py-3 rounded-full hover:scale-105 duration-300">
          Explore Products
        </button>

        <button className="border border-white px-7 py-3 rounded-full font-semibold">
          View Pricing
        </button>
      </div>

        <p className="mt-6 text-sm text-gray-200">
        14-day free trial • No credit card required • Cancel anytime
      </p>
    </div>
       

        
    );
};
export default Ready;