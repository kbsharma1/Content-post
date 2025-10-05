import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchPostById } from "./redux/PostsSlice";

export default function Post() {
  const { id } = useParams(); // get post ID from URL
  const dispatch = useDispatch();
  const { singlePost, isLoading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [dispatch, id]);

  if (isLoading) 
    return <h2>Loading post...</h2>;
  if (error) 
    return <p>{error}</p>;
  
  return (
    <div style={{ margin: "20px" }}>
      <Link to="/" style={{ textDecoration: "none", color: "blue" }}>Back to Home</Link>
      <div className="post-entry">
        <img
          src={`https://picsum.photos/400?random=${singlePost.id}`}
          alt=""
          style={{ width: "75%", height: "200px", objectFit: "cover", borderRadius: "5px", marginBottom: "12px" }}
        />
        <h2>{singlePost.title}</h2>
        <p><strong>User ID:</strong> {singlePost.userId}</p>
        <p>{singlePost.body}</p>
      </div>
    </div>
  );
}









// import { Link } from "react-router-dom";

// export default function Post(){
    
//     return(
//         <>
//                     <Link key={post.id} to={`/item/${post.id}`} style={{ textDecoration: "none", color: "inherit" }}>

//                         <div className="card">
//                             <img src={`https://picsum.photos/200?random=${post.id}`} alt="" className="post-img" />
//                             <p>User Id: {post.userId}</p>
//                             <h1>Title: {post.title}</h1>
//                             <p>
//                                 {shortBody} {isLong && <span className="read-more">Read more</span>}
//                             </p>
//                         </div>
//                     </Link>
//         </>
//     )
// }