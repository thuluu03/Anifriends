import Navbar from "../components/navbar/navbar"
import { supabase } from "../client"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"

const PostForm = () => {
    const form_template = {
        "user": null,
        "text": "",
        "images": {},
    }
    const [input, setInput] = useState(form_template)
    let params = useParams()

    useEffect(() => {
        const fetchInput = async () => {
            const { data, error } = await supabase
                                            .from('Posts')
                                            .select()
                                            .eq('id', params.id)
            setInput(data[0])
            console.log(data)
        }

        if (params.id !== undefined ) {
            fetchInput()
        }
    }, [])

    const handleInput = ( key, value ) => {
        setInput(
            {
                ...input,
                [key]: value
            }
        )
    }

    const handleNewPost = async (e) => {
        e.preventDefault();

        console.log(input)
        const {data, error} = await supabase
                                    .from('Posts')
                                    .insert([input])
                                    .select()
        console.log(data)
        console.log(error)
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        const post_id = params.id

        await supabase
                .from('Posts')
                .update(input)
                .eq('id', post_id)
                .select()
    }

    const handleSubmit = params.id === undefined ? handleNewPost : handleUpdate;

    return (
        <div className="container">
            <Navbar></Navbar>

            <form onSubmit={handleSubmit}>
                <label>
                    Title: 
                    <input 
                        type="text" 
                        onChange={(e) => handleInput("title", e.target.value)} 
                        defaultValue={input.title} />
                </label>

                <label>
                    <input 
                        type="text" 
                        onChange={(e) => handleInput("text", e.target.value)} 
                        defaultValue={input.text} />
                </label>
                <input type="submit"></input>
            </form>
        </div>
    )
}

export default PostForm;