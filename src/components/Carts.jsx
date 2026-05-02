import React from "react";

const Carts = ({setCarts, carts})=>{
    const Total= carts.reduce((sum,cart)=> sum + cart.price,0)

    const removeCartItem=(id) =>{
        const filteredCart = carts.filter(cart=> cart.id !=id)
        console.log(filteredCart);
        setCarts(filteredCart)
    }

    if(carts.length == 0){
        return <div className="text-3xl text-center font-bold ">No Carts</div>
    }
    return(
        <div className="space-y-4 w-1/2 mx-auto shadow">
            <p className=" text-3xl font-bold">Your Cart</p>
        {
            carts.map(cart=>(
                <div key={cart.id} className="shadow-md p-4 flex justify-between">
                    <div className="flex flex-col">
                        <p>{cart.icon}</p>
                        <p>{cart.name}</p>
                        <p>{cart.price}</p>
                    </div>
                    <div>
                        <button onClick={()=> removeCartItem(cart.id)} className="text-red-500 btn border-none ">Remove</button>
                    </div>
                </div>
            ))
        }
        {/* cart summery */}
        <div className="flex justify-between">
            <h1>Total</h1>
            <p className="text-2xl">${Total}</p>
        </div>
        <div>
            <button className="btn bg-blue-700 w-full text-white rounded-full">Proceed to Checkout</button>
        </div>
        </div>
    );
};
export default Carts;