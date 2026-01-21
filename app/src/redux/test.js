import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import plus from './type/plus';
import minusFun from './type/minus';

const TEST = () => {
    // Get the current value from the Redux store
    const m = useSelector(state => state.one.x);

    // Get the dispatch function from Redux
    const dispatch = useDispatch();

    // Memoize the increment action
    const increment = useCallback(() => {
        dispatch(plus());
    }, [dispatch]);

    // Memoize the decrement action
    const decrement = useCallback(() => {
        dispatch(minusFun());
    }, [dispatch]);

    return (
        <>
            {/* Buttons that dispatch actions to Redux store */}
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>

            {/* Display the current value from the store */}
            <div>{m}</div>
        </>
    );
};

export default TEST;
