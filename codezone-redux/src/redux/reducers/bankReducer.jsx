import { notplus, plus } from "../actions/bankActions";
//*reducer & cases
export const bankReducer = (state = 100, action) => {
    switch (action.type) {
      case plus:
        return state + action.payload;
      case notplus:
        return state - action.payload;
      default:
        return state;
    }
  };