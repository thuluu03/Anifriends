import Navbar from "../components/navbar/navbar";
import { supabase } from "../client";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Post from "../components/post/post";

const Forum = () => {
    const navigate = useNavigate()
    const [posts, setPosts] = useState([])

    useEffect(() => {
        const fetchData = async () => {

            const response = await supabase
                                    .from('Posts')
                                    .select('*')
            console.log(response.data)
            setPosts(response.data)
        }

        fetchData()
    }, [])

    const handleCreate = async () => {
        // navigate to NewPost page or Login/signup page
        const { data: { user } } = await supabase.auth.getUser()
        // if (user == null) {
        //     // navigate to login page
        // } else {
        //     // naviage to create a post page
        // }
        navigate("/post")
    }

    const Content = () => {
        if (posts.length == 0) {
            return <p> No Posts </p>
        } else {
            return (
            <div className="gallery">
                {posts.map((item) => (
                    <Post
                        key={item.id}
                        post_id={item.id}
                        user={item.user} // FIXME: Change column name to be 'user'
                        title={item.title}
                        images={item.images}
                        text={item.text}
                        created_at={item.created_at}
                        tags={item.tags}
                        like_count={item.like_count}
                    />
                ))}
            </div>
        )
        }
    }

    return (
        <div className="container">
            <Navbar></Navbar>
            <button onClick={handleCreate}>Create Post</button>
            Forum
            <Content />
        </div>
    )
}

export default Forum;