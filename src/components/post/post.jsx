import "./post.css"
import { Link } from "react-router-dom"

const Post = ({ post_id, user, title, text, images, created_at}) => {

    return (
        <div className="container">
            <Link to={"/post/" + post_id}>Edit</Link>
            <Link to={"/post-details/" + post_id}>
                <p className="minor-detail">created: {created_at}</p>
                <p className="major-detail">{user}</p>
                <p className="major-detail">{title}</p>
                <p className="content">{text}</p>
            </Link>
        </div>
    )
}

export default Post;