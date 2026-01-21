import { combineReducers } from "redux";
import count from "./reducer/count";

const tree = combineReducers({
    one: count,
})