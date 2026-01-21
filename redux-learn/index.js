// {__DO_NOT_USE__ActionTypes: {…}, applyMiddleware: ƒ, bindActionCreators: ƒ, combineReducers: ƒ, compose: ƒ, …}
// applyMiddleware
// ƒ applyMiddleware()
// bindActionCreators
// ƒ bindActionCreators(actionCreators, dispatch)
// combineReducers
// ƒ combineReducers(reducers)
// compose
// ƒ compose()
// createStore
// ƒ createStore(reducer, preloadedState, enhancer)
// legacy_createStore
// ƒ createStore(reducer, preloadedState, enhancer)
// __DO_NOT_USE__ActionTypes
// {INIT: '@@redux/INITh.5.5.q.e.o', REPLACE: '@@redux/REPLACEw.p.a.j.j', PROBE_UNKNOWN_ACTION: ƒ}
// __esModule
// true
// [[Prototype]]
// Object
// index.js:61 
// {dispatch: ƒ, subscribe: ƒ, getState: ƒ, replaceReducer: ƒ, @@observable: ƒ}
// @@observable
// ƒ observable()
// dispatch
// ƒ dispatch(action)
// getState
// ƒ getState()
// replaceReducer
// ƒ replaceReducer(nextReducer)
// subscribe
// ƒ subscribe(listener)
// [[Prototype]]
console.log(Redux);
console.log(ReduxThunk);

// const action = {
//     type: 'withdraw_money'
// }
//*constant
const withdraw_money = 'withdraw_money'
//*action creator
const withdraw = (amount) => {
    return {
        type: withdraw_money,
        payload: amount
    }
}
const action2 = {
    type: 'deposit_money'
}
const reducer = (state = 1000, action) => {
    switch (action.type) {
        case 'withdraw_money':
            return state - action.payload;
        case 'deposit_money':
            return state + 300;
        default:
            return state
    }
}
// const store = Redux.createStore(reducer);
// console.log(store);
// console.log(store.getState());
// store.dispatch(action);
// console.log(store.getState());
// store.dispatch(action2);
// console.log(store.getState());
// store.dispatch(withdraw(100));

// console.log(store.getState());
// const multi = Redux.combineReducers({
//     name: reducer,

// })
// store.subscribe(() => {
//     console.log("current state", store.getState());
// })
//*api redux-think
// const getProducts = async () => {    const res = await fetch('https://fakestoreapi.com/products')
//     const data = await res.json();
//     console.log(data);
// }
const GET_PRODUCTS = 'GET_PRODUCTS';
const getProduct = (products) => {
    return {
        type: GET_PRODUCTS,
        payload: products
    }
}
const fetchProduct = () => {
    return async (dispatch) => {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json();
        console.log(data);
        dispatch(getProduct(data));
    }
}
const multi = Redux.combineReducers({
    products: fetchProduct,
    bank: reducer
})
const store = Redux.createStore(multi, Redux.applyMiddleware(ReduxThunk));
store.dispatch(fetchProduct())
let value = document.querySelector('#value');
value.innerHTML = store.getState().bank;
let amount = document.querySelector('#amount');
let withdraw_btn = document.querySelector('#withdraw');
let deposit_btn = document.querySelector('#deposit');
withdraw_btn.addEventListener('click', () => {
    store.dispatch(withdraw(+amount.value))
})
store.subscribe(() => {
    value.innerHTML = store.getState().bank;

})