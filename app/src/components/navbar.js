//or const Navbar = function(){}

import { Link, NavLink } from "react-router-dom";

//or const Navbar = ()=>{}
function Navbar() {
    const click = () => {
        console.log('click')
    }
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" onClick={click} ></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" to={`/home`}>Home</Link>
                            <NavLink to="https://www.google.com" target="_blank">google</NavLink>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to={`/html`}>Html</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to={`/LifeStyle`}>LifeStyle</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to={`/Api`}>Api</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
export default Navbar;