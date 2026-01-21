import { createSlice, createAsyncThunk, configureStore } from "@reduxjs/toolkit";
import axios from "axios";

const api = "https://jsonplaceholder.typicode.com/posts";

const initialState = {
    posts: [], // Fulfilled
    loading: false, // Pending
    error: false, // Rejected
};

// Thunk for fetching posts
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
    const response = await axios.get(api);
    return response.data; // Return the data from the API response
});

// Redux slice
const postsSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = action.payload;
            })
            .addCase(fetchPosts.rejected, (state) => {
                state.loading = false;
                state.error = true;
            });
    },
});

const reducers = postsSlice.reducer;
const store = configureStore({
    reducer: reducers
})
store.subscribe(()=>{
    console.log(store.getState())
})
store.dispatch(fetchPosts())


export default postsSlice.reducer;
