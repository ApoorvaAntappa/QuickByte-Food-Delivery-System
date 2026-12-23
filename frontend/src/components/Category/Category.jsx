import "./Category.css";

import { categories } from "../../data/dummyData";


function Category(){

    return(

        <section className="category-section">


            <h2>
                Food Categories
            </h2>


            <div className="category-container">


                {
                    categories.map((category)=>(


                        <div 
                        className="category-card"
                        key={category.id}
                        >

                            <span>
                                {category.emoji}
                            </span>


                            <p>
                                {category.name}
                            </p>


                        </div>


                    ))
                }


            </div>


        </section>

    );

}


export default Category;