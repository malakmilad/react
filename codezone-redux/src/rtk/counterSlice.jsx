import { createSlice } from '@reduxjs/toolkit'
import { fetchProducts } from './fetch'
//*constant &actions &reducer
const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
  
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
  },
  extraReducers:(builder)=>{
    builder.addCase(fetchProducts.fulfilled,(state,action)=>{
        console.log(action)
    }).addCase(counterSlice.rejected,(state,action)=>{
        console.log(action)
    })
    .addCase(counterSlice.pending,(state,action)=>{
        console.log(action)
    })
  }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer