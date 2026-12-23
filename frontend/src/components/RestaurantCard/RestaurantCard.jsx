import "./RestaurantCard.css";

import { Link } from "react-router-dom";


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


            <Link

            to={`/restaurant/${restaurant.id}`}

            className="view-btn"

            >

            View Menu

            </Link>


        </div>

    );

}


export default RestaurantCard;