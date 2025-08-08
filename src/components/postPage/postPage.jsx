import "./postPage.css"
import Carousel from "../carousel/carousel";
import { useState, useEffect } from "react";
import { supabase } from "../../client";
import { useParams, Link } from "react-router-dom";
import Navbar from "../navbar/navbar";
import Heart from "../heart/heart";
import MiniComment from "../miniComment";

const PostPage = ( {created_at, post_id, user, text, tags, title, images, like_count}) => {
    const [comments, setComments] = useState([])
    const [curUser, setCurUser] = useState(null)
    const params = useParams()
    const [input, setInput] = useState({["post_id"]: params.id})
    const [submission, setSubmiss] = useState(false)



    useEffect(() => {
        const fetchComments = async () => {
            const { data, error } = await supabase.from('Comments').select('*').eq('post_id', params.id)
            setComments(data)
            console.log(comments)
        }
        const fetchUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setCurUser(user)

            setInput({
                ...input,
                ["email"]: curUser?.email,
                ["user_id"]: curUser?.id,
            })
        }

        fetchComments()
        fetchUser()
    }, [submission])

    const handleSubmit = async (e) => {
        // get comments related to this post_id
        e.preventDefault()

        console.log(input)
        await supabase.from('Comments').insert(input).select()
        setSubmiss(!submission)
    }

    return (
        <div className="details-container">
            <div className="header">
                <div className="post-header">
                    <h2>{title}</h2>
                    <p>{text}</p>
                    {/* image carousel */}
                    <Link to={"/post/" + post_id}>Edit</Link>
                </div>
                <div className="post-footer">
                    <Heart post_id={params.id} />
                    <p className="minor-detail">created: {created_at}</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Send a comment" onChange={(e) => setInput({...input, ["text"]: e.target.value})}/>
                    <input type="submit"/>
                </form>
            </div>
            <div className="body">
                {comments.map((item, key) => (
                    <MiniComment
                        key={key}
                        email={item.email}
                        text={item.text}
                    />
                ))}
            </div>
        </div>
    )
}

export default PostPage;