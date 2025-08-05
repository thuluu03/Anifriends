import { useParams } from "react-router-dom"
import Navbar from "../components/navbar/navbar"

const PostDetails = () => {
    let params = useParams()
    return (
        <div>
            <Navbar/>
            details 
        </div>
    )
}

export default PostDetails;