import { useDispatch, useSelector } from "react-redux"
import { addCount, minusCount } from "./method";

const Test = () => {
    const selector = useSelector(state => state.count);
    const dispatch = useDispatch();
    const handleAdd = () => {
        dispatch(addCount());
    }
    const handleMinus = () => {
        dispatch(minusCount());
    }
    return (
        <>
            <h1>{selector}</h1>
            <button onClick={handleAdd}>add</button>
            <button onClick={handleMinus}>minus</button>
        </>
    )
}
export default Test;

