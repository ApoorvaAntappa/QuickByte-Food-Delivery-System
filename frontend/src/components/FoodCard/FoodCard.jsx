import "./FoodCard.css";


function FoodCard({food}){


return(

<div className="food-card">


<img
src={food.image}
alt={food.name}
/>


<h3>
{food.name}
</h3>


<p>
₹{food.price}
</p>


</div>

);


}


export default FoodCard;