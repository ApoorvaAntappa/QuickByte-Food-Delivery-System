import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";


import { restaurants } from "../../data/dummyData";


import "./Restaurants.css";



function Restaurants(){


return(

<div className="restaurants-page">


<h1>
All Restaurants
</h1>



<div className="restaurant-list">


{

restaurants.map((restaurant)=>(


<RestaurantCard

key={restaurant.id}

restaurant={restaurant}

/>


))


}



</div>



</div>

);


}



export default Restaurants;