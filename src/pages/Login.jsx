import { supabase } from "../client"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/navbar/navbar"

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        console.log(email)

        let { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            alert(error.message)
        }
    }

    return (
        <div className="container">
            <Navbar></Navbar>
            <h2>Please enter your information below to log in</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Email: 
                    <input type="text" required={true} onChange={(e) => {setEmail(e.target.val)}}/>
                </label>
                <label>
                    Password:
                    <input type="text" required={true} onChange={(e) => {setPassword(e.target.val)}}/>
                </label>
                <input type="submit" value={"enter"} />
            </form>
        </div>
    )
}

export default Login;