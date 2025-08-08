
const MiniComment = ( { email, text }) => {
    return (
        <div className="mini-comment">
            <h3>{ email ? email : "anonymous"}</h3>
            <p>{text}</p>
        </div>
    )
}

export default MiniComment;