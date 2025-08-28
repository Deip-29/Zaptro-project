import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { CloudHail } from "lucide-react";
import  axios  from "axios";
import Footer from "./components/Footer";
import SingleProduct from "./components/SingleProduct";
import CategoryProduct from "./pages/CategoryProduct";
import { useCart } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";



function App() {
 const [location,setLocation]=useState()
 const[openDropDown,setopenDropDown]=useState(false);
 const{cartItem,setCartItem}=useCart()

  const getLocation=async()=>{
    navigator.geolocation.getCurrentPosition(async pos=>{
      const{latitude,longitude}=pos.coords
      // console.log(latitude,longitude);
      const url=`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try{
        const location= await axios.get(url);
        const exactLocation =location.data.address
        setLocation(exactLocation)
        setopenDropDown(false)
      }catch(error){
        console.log(error)
      }
    })
  }
  useEffect(()=>{
    getLocation()
  },[])

  // Load cart from Local Storage on initial Rednder

  useEffect(()=>{
    const storedCart= localStorage.getItem('cartItem')
    if(storedCart){
      setCartItem(JSON.parse(storedCart))
    }
  },[])

  //save cart to Local Storage whenevr it changes
  useEffect(()=>{
  localStorage.setItem('cartItem',JSON.stringify(cartItem))
  },[cartItem])

  return (
    <BrowserRouter>
     <Navbar location={location} getLocation={getLocation} openDropDown={openDropDown} setopenDropDown={setopenDropDown}/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/products" element={<Products/>}></Route>
        <Route path="/products/:id" element={<SingleProduct/>}></Route>
        <Route path="/category/:category" element={<CategoryProduct/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/cart" element={<ProtectedRoute>

         <Cart location={location} getLocation={getLocation}/></ProtectedRoute>}></Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;