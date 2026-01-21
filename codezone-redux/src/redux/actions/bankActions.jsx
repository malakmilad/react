//*constants and action payload
export const plus = "plus";
export const notplus = "notplus";
export const add = (amount) => {
  return {
    type: plus,
    payload: amount,
  };
};
export const minus = (amount) => {
  return {
    type: notplus,
    payload: amount,
  };
};