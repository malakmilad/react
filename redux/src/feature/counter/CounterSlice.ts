import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
    value: number;
}

const initialState: CounterState = {
    value: 0,
};

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        // Increment
        incremented(state) {
            state.value += 1; // Mutate the state directly
        },
        // Decrement
        decremented(state) {
            state.value -= 1;
        },
        amount(state,action:PayloadAction<number>){
            state.value +=action.payload;
        }
    },
});

// Correctly export the action as incremented
export const { incremented } = counterSlice.actions;
export default counterSlice.reducer;
