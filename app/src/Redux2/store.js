import { createStore } from "redux";
import { Reducer } from "./reducer";

export const STORE=createStore(Reducer);