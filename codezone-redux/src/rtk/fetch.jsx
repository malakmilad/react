import { createAsyncThunk } from "@reduxjs/toolkit";

export let fetchProducts=createAsyncThunk('products/fetchProducts',async()=>{
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();
    console.log(data);
})