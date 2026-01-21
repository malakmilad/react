import { useReducer } from "react";
//*Reducers are pure functions that take a previous state and an action to return a new state.
//*If you find yourself keeping track of multiple pieces of state that rely on complex logic, useReducer may be useful.


const Reducer = () => {
    const reducer = (state, action) => {
        switch (action) {
            case "plus":
                return state + 1;
            case "minus":
                return state - 1;
            default:
                return state;
        }
    }
    const [state, dispatch] = useReducer(reducer, 0)
    return (
        <div>
            <button onClick={() => dispatch("plus")}>+</button>
            <button onClick={() => dispatch("minus")}>-</button>
            {state}
            <h1>reducer</h1>
        </div>
    );
}
export default Reducer;