import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Restaurants from "../pages/Restaurants";
import Cart from "../pages/Cart";
import Orders from "../pages/Orders";


function AppRoutes(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route path="/restaurants" element={<Restaurants/>}/>

<Route path="/cart" element={<Cart/>}/>

<Route path="/orders" element={<Orders/>}/>


</Routes>

</BrowserRouter>

)

}


export default AppRoutes;