import { useEffect, useRef, useState } from "react";

const Hook = () => {
    // Use refs
    //*The useRef Hook allows you to persist values between renders.

    //*It can be used to store a mutable value that does not cause a re-render when updated.

    //*It can be used to access a DOM element directly.
    //*The useRef hook lets you manage a value that’s not needed for rendering
    const [count, setCount] = useState(0);
    // const ref = useRef(0);
    // useEffect(() => {
    //     count.current = count.current + 1;
    // },);
    // Use refs
    // const inputRef = useRef(null); // Ref for input
    const buttonRef = useRef(null); // Ref for button

    useEffect(() => {
        // if (inputRef.current) {
        //     inputRef.current.focus(); // Focus on the input when the component mounts
        // }
        if (buttonRef.current) {
            buttonRef.current.click();
        }
    }, []);

    const handleButton = () => {
        setCount((prevCount) => prevCount + 1); // Update count correctly
    };

    return (
        <>
            <h1>Render Count: {count}</h1>
            <button onClick={handleButton} ref={buttonRef}>
                onClick
            </button>
        </>
    );
};

export default Hook;
