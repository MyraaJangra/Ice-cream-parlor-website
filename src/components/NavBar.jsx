import { Link } from "react-router-dom";

function NavBar(){
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-3 shadow-lg">
            <h4 className="fw-bold"> Myraa's Ice Cream Parlor</h4>
            <div className="ms-auto">
                <Link className="nav-link d-inline mx-2" to="/">Home</Link>
                <Link className="nav-link d-inline mx-2" to="/about">About </Link>
                <Link className="nav-link d-inline mx-2" to="/contact">Contact us</Link>
            </div>
        </nav>
    )
}
export default NavBar