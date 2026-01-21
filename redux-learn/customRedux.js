(function () {
    const customRedux = (function () {
        function createStore(reducer) {
            let state;
            let listeners = [];
            const getState = () => state;
            const dispatch = (action) => {
                console.log(action)
                state = reducer(state, action);
                listeners.forEach((listener) => listener())
            }
            const subscribe = (listener) => {
                listeners.push(listener);
            }
            dispatch({})
            console.log(state);

            return {
                getState,
                dispatch,
                subscribe
            }
        }
        return {
            createStore
        }
    })()
    if (!window.customRedux) {
        window.$redux = window.customRedux = customRedux;
    }
})()