import Hero from "../../components/Hero/Hero";
import Category from "../../components/Category/Category";

import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import FoodCard from "../../components/FoodCard/FoodCard";

import { restaurants, foods } from "../../data/dummyData";

import "./Home.css";


function Home(){


    return(

        <div className="home">


            <Hero/>


            <Category/>



            <section className="section">


                <h2>
                    Popular Restaurants
                </h2>


                <div className="card-container">


                {
                    restaurants.map((restaurant)=>(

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
                    foods.map((food)=>(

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