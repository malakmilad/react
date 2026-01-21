import { applyMiddleware, combineReducers, createStore } from "redux";
import { bankReducer } from "./reducers/bankReducer";
import { thunk } from "redux-thunk";
import getProducts from "./reducers/getProducts";

//*combine multi reducers
combineReducers({
    bank:bankReducer,
    product:getProducts
})
//*store
export const store = createStore(bankReducer,applyMiddleware(thunk));