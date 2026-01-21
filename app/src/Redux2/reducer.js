import { add, minus } from "./types";

export const Reducer = (state = { count: 0 }, action) => {
    switch (action.type) {
        case add:
            return { count: state.count + 1 }
        case minus:
            return { count: state.count - 1 }
        default:
            return state
    }
}