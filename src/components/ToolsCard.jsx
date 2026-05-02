import { FaCheck } from "react-icons/fa";
import { use } from "react";
import toast from "react-hot-toast";

const ToolsPromise = fetch('./tools.json'). then(res=> res.json());

const ToolsCard =({carts, setCarts}) => {
    const tools= use( ToolsPromise)
   

    const addToCart = (tool)=>{
      const isExist = carts.find(c=>c.id==tool.id);
      if(isExist){
        toast.error('item is already in cart')
        return
      }
      setCarts([...carts,tool])
      toast.success('item added to cart')
     
    }
    const isInCart = (id) => carts.find(cart=>cart.id == id)

    return(
           <div className="grid grid-cols-3 justify-items-center gap-6">
         { 
         tools.map(tool =>(
            <div
            key={tool.id}
             className="card w-96 bg-base-100 card-md shadow-sm">
          <div className="card-body">
            <span>{tool.tag}</span>
            <span>{tool.icon}</span>
          
             <h2 className="card-title text-3xl">{tool.name}</h2>
               <p><span className="text-2xl">${tool.price}</span>/{tool.period}</p>

               <p>{tool.description}</p>
<div>
                 {
                tool.features.map(feature =><div className="flex space-x-2">
                    <span> <FaCheck /> </span>
                    <p>{feature}</p>
                </div>)
               }
</div>
               <div className="w-full card-actions">
              <button disabled={isInCart(tool.id)}
               onClick = {() => addToCart(tool)} className="btn btn-primary w-full rounded-full">Buy Now</button>
           </div>
            </div>
         </div>
         ))
         }
           </div>
    );
};
export default ToolsCard;