//*1- create an  type
//*2- create action createAction(name_of_Action)
//*3-create an reducer function =>createReducer(initialstate={counter:0},(builder)=>{builder.addCase(action,(state,action)=>{state.counter++;})})
//*4-create an Slice =>action +reducer
//*5-create an async thunk=>redux-thunk

import { configureStore, createAction, createAsyncThunk, createReducer, createSlice, nanoid } from "@reduxjs/toolkit";
import axios from "axios";

//*6 -configure an store 
const initialState = {
    counter: 0
};
//*action
//*const action = createAction("increment")
const increment = createAction("increment", (amount, user) => {
    return {
        payload: {
            amount,
            user,
            id: nanoid()
        }
    }
});
//

console.log(increment(10, "malak")) //*20 is payload
//*reducer
const counterReducer = (state = { count: 0 }, action) => {
    switch (action.type) {
        case "increment":
            return {
                count: state.count + 1
            }
        default:
            return {
                state
            }
    }
}
const loka = {
    y: 0
};
const reducer = createReducer(loka, (builder) => {
    builder
        .addCase("increment", (state, action) => {
            state.y += 1;
        })
        .addCase("incrementBy", (state, action) => {
            state.y += action.payload.amount;
        })
})
//*map notation
const add = createAction("add");
const minus = createAction("minus");

const counterSlice = createAction(initialState, {
    [add]: (state) => {
        state.counter += 1;
    },
    [minus]: (state) => {
        state.counter -= 1;
    },
})
//*store 
const store = configureStore({
    reducer: counterSlice

})
//*dispatch
store.dispatch(store.getState());

store.dispatch(add());
//*create slice 
//*=>create action + create reducer to generate actions and reducer
const slice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        add: (state) => {
            state.counter += 1;
        },
        minus: (state) => {
            state.counter -= 1;
        }
    }
});
//*create async thunk is middleware asynchronously action
//*pending
//*fulfilled
//*rejected
//*promise
const fetch = createAsyncThunk("posts", async () => {
    const data = await axios.get("url");
    return data
})