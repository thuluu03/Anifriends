import { supabase } from "../client";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UpdateName = () => {
    const [name, setName] = useState("")
    const navigate = useNavigate()
    // get user 
    // update name 
    useEffect(() => {
        const fetchUser = async () => {
            const { data, error } = await supabase.auth.getUser()
        }
    }, [])

    const handleSubmit = async () => {
        const { data, error } = await supabase.auth.updateUser(
                                            {
                                                data: { displayName : name }
                                            }
                                        )
        if (!error) {
            navigate("/success")
        } else {
            alert(error.message)
        }
    }

    return (
        <div className="new-name-container">
            <form onSubmit={handleSubmit}>
                <label>
                    Choose a name to display:
                    <input type="text" required={true} placeholder="enter name" onChange={(e) => setName(e.target.value)}/>
                    <input type="submit" value={"enter"}/>
                </label>
            </form>
        </div>
    )
}

export default UpdateName;