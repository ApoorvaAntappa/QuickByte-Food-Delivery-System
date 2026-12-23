import { useState } from "react";


import Hero from "../../components/Hero/Hero";
import Category from "../../components/Category/Category";
import SearchBar from "../../components/SearchBar/SearchBar";

import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import FoodCard from "../../components/FoodCard/FoodCard";


import { restaurants, foods } from "../../data/dummyData";


import "./Home.css";



function Home(){


const [searchTerm,setSearchTerm]=useState("");



const filteredRestaurants = restaurants.filter((restaurant)=>

restaurant.name
.toLowerCase()
.includes(searchTerm.toLowerCase())

);



const filteredFoods = foods.filter((food)=>

food.name
.toLowerCase()
.includes(searchTerm.toLowerCase())

);



return(

<div className="home">


<Hero/>


<SearchBar

searchTerm={searchTerm}

setSearchTerm={setSearchTerm}

/>



<Category/>



<section className="section">


<h2>
Popular Restaurants
</h2>



<div className="card-container">


{

filteredRestaurants.map((restaurant)=>(


<RestaurantCard

key={restaurant.id}

restaurant={restaurant}

/>


))

}


</div>


</section>





<section className="section">


<h2>
Popular Food
</h2>



<div className="card-container">


{

filteredFoods.map((food)=>(


<FoodCard

key={food.id}

food={food}

/>


))

}


</div>


</section>



</div>

);


}



export default Home;