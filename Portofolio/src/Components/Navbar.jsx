import { NavLink } from "react-router-dom";
import './Navbar.css';
const Navbar=()=>{
     return (
        <nav className="nav">
            <ul className="nav-ul">
                <li className="nav-li">
                    <NavLink className="nav-a" to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink className="nav-a" to="/amathal">Amathal</NavLink>
                </li>
                <li>
                    <NavLink className="nav-a" to="/gallery">Gallery</NavLink>
                </li>
            </ul>
        </nav>
     );
}
export default Navbar;