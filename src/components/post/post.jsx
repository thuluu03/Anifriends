import Heart from "../heart/heart";
import "./post.css"
import { Link } from "react-router-dom"

const Post = ({ post_id, user, title, text, images, created_at, tags, like_count}) => {

    return (
        <div className="post-container">
            <div className="header">
                <div className="title">
                    <h3>{title}</h3>
                    <p>by {user?.email}</p>
                </div>
                <Link to={"/post/" + post_id}>Edit</Link>
            </div>
            <Link to={"/post-details/" + post_id}>

            <div className="post-footer">
                <Heart post_id={post_id}/>
                <p className="minor-detail">created: {created_at}</p>
            </div>
            </Link>
        </div>
    )
}

export default Post;