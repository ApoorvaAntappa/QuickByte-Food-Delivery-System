import "./RestaurantCard.css";


function RestaurantCard({restaurant}){


return(

<div className="restaurant-card">


<img 
src={restaurant.image}
alt={restaurant.name}
/>


<h3>
{restaurant.name}
</h3>


<p>
⭐ {restaurant.rating}
</p>


<p>
{restaurant.cuisine}
</p>


</div>

);


}


export default RestaurantCard;