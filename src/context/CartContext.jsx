import { Children, createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
// import Products from "../pages/Products";

export const CartContext = createContext(null);

export const CartProvider  =({children})=>{
  const [cartItem , setCartItem]=useState([]);
  
  const addToCart=(product)=>{
    const itemInCart=cartItem.find((item)=> 
    item.id === product.id);
    if(itemInCart){
      const updatedCart =cartItem.map((item)=>
      item.id=== product.id ? {...item,quantity: item.quantity + 1} : item);
      setCartItem(updatedCart)
      toast.success("Product Quantity increased")
    }else{
      //add new item with qunatity 1
  
      setCartItem([...cartItem,{...product,quantity:1}])
      toast.success("Product is added to cart")
    }}
   
    const updateQuantity=(cartItem,productId,action)=>{
      setCartItem(cartItem.map(item=>{
        if(item.id === productId){
          let newUnit=item.quantity;
          if(action== "increase"){
            newUnit=newUnit+1
           toast.success("Quantity is Incresed")
          }else if(action == "decrese"){
            newUnit=newUnit-1
            toast.success("Quantity is Decresed")
          }
        
          return newUnit > 0 ? {...item,quantity:  newUnit}: null
        }
        return item;

      }).filter(item=> item != null)//remove 
      ) ;
    };
 

    const deleteItem =(productId)=>{
      setCartItem(cartItem.filter(item=> item.id !== productId ))
      toast.success("Product is removed from cart")
    }
  
  return <CartContext.Provider value={{cartItem,setCartItem,addToCart,updateQuantity,deleteItem}}>
    {children}
  </CartContext.Provider>
}

export const useCart=()=>useContext(CartContext)

