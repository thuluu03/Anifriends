import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Navbar from "../components/navbar/navbar"
import { supabase } from "../client"
import PostPage from "../components/postPage/postPage"

const PostDetails = () => {
    let params = useParams()
    const [data, setData] = useState({})


    useEffect(() => {
        const fetch = async () => {
            const {data, error} = await supabase
                                .from('Posts')
                                .select('*')
                                .eq('id', params.id)
            setData(data[0]) // get a singular entry
        }

        fetch()
    }, [])

    const handleClick = async () => {
        await supabase
                .from('Posts')
                .delete()
    }

    return (
        <div>
            <Navbar/>
            <PostPage
                created_at={data.created_at}
                post_id={data.id}
                user={data.user}
                title={data.title}
                text={data.text}
                images={data.images}
                tags={data.tags}
                like_count={data.like_count}
            />
            <button className="delete" onClick={handleClick}> Delete </button>
        </div>
    )
}

export default PostDetails;