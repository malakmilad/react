import { add, minus } from "./types"

export const addCount = () => {
    return {
        type: add
    }
}
export const minusCount = () => {
    return {
        type: minus
    };
}