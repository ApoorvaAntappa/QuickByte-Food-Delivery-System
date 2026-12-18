import { Link } from "react-router-dom";


function Navbar(){

return(

<nav className="flex justify-between items-center px-10 py-5 shadow">


<h1 className="text-2xl font-bold text-orange-500">
QuickByte 🍔
</h1>


<div className="space-x-6">

<Link to="/">
Home
</Link>


<Link to="/restaurants">
Restaurants
</Link>


<Link to="/cart">
Cart
</Link>


<Link to="/login">
Login
</Link>


</div>


</nav>

)

}


export default Navbar;