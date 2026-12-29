function About(){
    return(
        <div className="row my-3">
            {/* left side part */}
            <div className="col-md-6">
             <h1>About us</h1> 
             <p> <b><i>We believe ice cream should be an adventure. That’s why we dream up flavors that surprise, delight, and occasionally make you say “Wait… that actually works?”

Our team blends creativity with quality, using real ingredients and bold ideas to craft scoops that spark joy. From our rainbow‑swirled signature cones to our rotating lineup of seasonal experiments, we’re here to make dessert the most exciting part of your day.

Come for the classics, stay for the weird ones — and bring your curiosity with you.</i></b></p>
            </div>
            {/* right side part */}
            <div className="col-md-6">
                <img src="https://img.freepik.com/premium-photo/tasty-ice-cream-isolated-white_118124-228123.jpg?w=2000" alt="" className="img-fluid"/>
            </div>
        </div>
    )
}
export default About