import { useState, useEffect } from "react"
import heartFull from "../../assets/heart-empty.png"
import heartEmpty from "../../assets/heart-full.png"
import "./heart.css"
import { supabase } from "../../client"

const Heart = ({post_id}) => {
    const [isClicked, setIsClicked] = useState(false)
    const [count, setCount] = useState(0)

    useEffect(() => {
        const fetchCounts = async () => {
            if (post_id) {
                 const { data, error } = await supabase.from('Posts').select("*").eq('id', post_id)
                setCount(data[0]?.like_count)
            }
        }

        fetchCounts()
    }, [isClicked])

    const handleClick = async () => {
        await supabase.from('Posts').update({like_count: count+1}).eq('id', post_id)

        setIsClicked(!isClicked)
    }

    return (
        <div className="heart-container">
            <img src= {isClicked == true ? heartFull : heartEmpty} onClick={handleClick}/>
            <p>{count}</p>
        </div>
    )
}

export default Heart;