import React,{useState} from "react";
import axios from "axios";

const CommentCreate = ({postId}) =>{
    const [content,setContent] = useState("");

    const onSubmit = async() => {
        await axios.post(`http://localhost:4001/${postId}/comment`,{
            content
        })
        setContent("")
    }

    return (
    <div>
        <form onSubmit={onSubmit}>
            <div className="form-group">
                <label>New Comment</label>
                <input value={content} onChange={(e)=>setContent(e.target.value)}className="form-control"/>
            </div>
            <button className="btn-primary btn">Submit</button>
        </form>
    </div>
    );
}

export default CommentCreate;