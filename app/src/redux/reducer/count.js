import React from 'react'

const count = (state = { x: 0 }, action) => {
    switch (action.type) {
        case 'add':
            return { x: state.x + 1 };
        case 'minus':
            return { x: state.x - 1 };
        default:
            return state;
    }
}

export default count
