import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./redux/PostsSlice";
import { Link } from "react-router-dom";

export default function Home(){

    const dispatch=useDispatch();
    const posts=useSelector((state)=>state.posts);

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);
  
    if(posts.isLoading){
        return <h2>Loading...</h2>
    }

    const MAX_LENGTH = 70;
    
    return(
        <>
            <div className="cards-container">

            {posts.data && posts.data.map((post) => {

                const isLong = post.body.length > MAX_LENGTH;
                const shortBody = isLong ? post.body.slice(0, MAX_LENGTH) + "..." : post.body;

                return(
                <Link key={post.id} to={`/item/${post.id}`} style={{ textDecoration: "none", color: "inherit" }}>

                    <div className="card">
                        <img src={`https://picsum.photos/200?random=${post.id}`} alt="" className="post-img" />
                        <p>User Id: {post.userId}</p>
                        <h1>Title: {post.title}</h1>
                        <p>
                            {shortBody} {isLong && <span className="read-more">Read more</span>}
                        </p>
                    </div>
                </Link>
                )

            })} 

            </div>   
        </>
    );
}