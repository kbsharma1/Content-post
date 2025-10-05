import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

const initialState={
    data:[],
    singlePost: [],
    error:null,
    isLoading:false,
}

//Create fetch data with MiddleWare (AsyncThunk)
export const fetchPosts= createAsyncThunk("getPosts", async function(){
    const res= await fetch("https://jsonplaceholder.typicode.com/posts")
    return res.json();
})

export const fetchPostById = createAsyncThunk("getPostsById", async (id) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
});

//Main Slice for cases with fetch data
const PostsSlice=createSlice({
    name:"posts",
    initialState,
    extraReducers: (builder)=>{
        builder.addCase(fetchPosts.fulfilled, (state, action)=>{
            state.isLoading=false;
            state.data=action.payload;
        })

        builder.addCase(fetchPosts.rejected, (state)=>{
            state.isLoading=false;
            state.error="Problem Occur";
        })

        builder.addCase(fetchPosts.pending, (state)=>{
            state.isLoading=true;
        })

        //for specific post
        .addCase(fetchPostById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.singlePost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state) => {
        state.isLoading = false;
        state.error = "Failed to fetch post";
      });

    },

})

export default PostsSlice.reducer;