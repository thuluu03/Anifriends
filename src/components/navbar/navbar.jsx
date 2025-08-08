import { NavLink } from "react-router-dom"
import { supabase } from "../../client"
import { useState, useEffect } from "react"
import "./navbar.css"

const Navbar = () => {
    const [user, setUser] = useState(null)
    const [isOut, setIsOut] = useState(false)

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user }} = await supabase.auth.getUser()

            setUser(user)
        }

        fetchUser()
    }, [isOut])

    const handleSignOut = async () => {
        const { error } = await supabase.auth.signOut()
        setIsOut(!isOut)
    }

    const LoginLinks = () => {
        if (user) {
            return (
                <div className="logins">
                    <button onClick={handleSignOut}>Sign Out</button>
                </div>
            )
        } else {
            return (
               <div className="logins">
                    <NavLink to='/signup'> Sign up </NavLink>
                    <NavLink to='/login'> Log in </NavLink>
                </div>
            )
        }
    }

    return (
        <div className="navbar">
            <div className="navbar-container">
                <div className="links">
                    <NavLink to='/'> Home </NavLink>
                    <NavLink to='/forum'> Forum </NavLink>
                    <NavLink to='/profile'> Profile </NavLink>
                </div>
                <LoginLinks/>
            </div>
        </div>
    )
}

export default Navbar;