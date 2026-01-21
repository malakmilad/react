console.log($redux)
//*constant
const WITHDRAW_MONEY = 'WITHDRAW_MONEY';
const DEPOSIT_MONEY = 'DEPOSIT_MONEY';
//*actions creator 
const withdraw = (amount) => {
    return {
        type: WITHDRAW_MONEY,
        payload: amount
    }
}
const deposit=(amount)=>{
    return{
        type: DEPOSIT_MONEY,
        payload: amount
    }
}
//*reducers
const bankReducer = (state = 100, action) => {
    switch (action.type) {
        case WITHDRAW_MONEY:
            return state - action.payload;
        default:
            return state
    }
}
//*store
const store = $redux.createStore(bankReducer);
console.log(store)
//*dispatch
console.log(store.dispatch(withdraw(50)))
console.log(store.getState())