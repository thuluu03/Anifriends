import { NavLink } from "react-router-dom"

const Navbar = () => {
    return (
        <div className="container">
            <NavLink to='/'> Home </NavLink>
            <NavLink to='/forum'> Forum </NavLink>
            <NavLink to='/profile'> Profile </NavLink>
        </div>
    )
}

export default Navbar;