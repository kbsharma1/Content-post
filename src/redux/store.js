import { configureStore } from "@reduxjs/toolkit";
import PostsReducer from './PostsSlice.js';

export const store= configureStore({
    reducer:{
        posts:PostsReducer,
    },
})