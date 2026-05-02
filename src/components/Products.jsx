
import { useState } from "react";
import Carts from "./Carts";
import ToolsCard from "./ToolsCard";

const Products =({carts, setCarts}) => {

const [activeTab, setActiveTab] = useState('tools')

    return(
           <div className="mt-36">
            {/* static content */}
            <div className="text-center space-y-6">
           <h1 className="text-5xl font-bold">Premium Digital Tools</h1>
           <p className="">Choose from our curated collection of premium digital products designed <br/> to boost your productivity and creativity.</p>
           <div className="space-x-4">
            <button onClick={()=> setActiveTab('tools')} className=" rounded-full bg-[#4F39F6] btn">Products</button>
            <button onClick={()=> setActiveTab('carts')} className="btn rounded-full">Cart</button>
           </div>
            </div>
               {/* dynamic */}
            <div>
            {/* <ToolsCard carts={carts} setCarts={setCarts}/>
          <Carts carts={carts}/> */}

                    {
                       activeTab == 'tools' ? (<ToolsCard carts={carts} setCarts={setCarts}/>):(<Carts setCarts={setCarts} carts={carts}/>)
                      }
            </div>
           </div>
    );
};
export default Products;