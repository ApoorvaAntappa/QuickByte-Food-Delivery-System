import "./Hero.css";


function Hero(){

    return(

        <section className="hero">


            <div className="hero-content">


                <h1>
                    Delicious Food
                    Delivered Fast
                </h1>


                <p>
                    Order your favourite meals from
                    the best restaurants near you.
                </p>


                <div className="search-box">


                    <input
                    type="text"
                    placeholder="Search food or restaurants"
                    />


                    <button>
                        Search
                    </button>


                </div>


            </div>


        </section>

    );

}


export default Hero;