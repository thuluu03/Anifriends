import Navbar from "../components/navbar/navbar";
import { supabase } from "../client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(email, password)
        const { data, error } = await supabase.auth.signUp({
            email,
            password
        })

        console.log(data, error)

        if (error == null) {
            navigate('/login')
        } else {
            alert("Could not create account. Please try again." + error.message)
        }
    }

    return (
        <div className="container">
            <Navbar></Navbar>

            <div className="inner">
                <h3>Sign Up</h3>
                <p> Create an account to access more Anifriend features!</p>
                <form onSubmit={handleSubmit}>
                    <label>
                        Email: 
                        <input type="text" required={true} onChange={(e) => setEmail(e.target.value)}/>
                    </label>
                    <label>
                        Password:
                        <input type="text" required={true} onChange={(e) => setPassword(e.target.value)}/>
                    </label>
                    <input type="submit" value={"Create"}></input>
                </form>
            </div>
        </div>
    )
}

export default Signup;