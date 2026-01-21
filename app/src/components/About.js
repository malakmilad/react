import { useState, useEffect } from "react";
const About = () => {
    // let userName = 'malak'
    let [count, setCount] = useState(1);
    //!user name = 'malak'
    //!set userName is to change the user name
    useEffect(() => {
        console.log('unlimited')
    }, [])
    useEffect(() => {
        console.log('once')
    },)
    const change = () => {
        setCount(count = count + 1)
    }
    const test = () => {
        console.log('test');
    }
    return (
        <div className="container">
            <h1>{count}</h1>
            <button onClick={change}>change</button>
            <button onClick={() => test()}>test</button>


        </div>
    );
}
export default About;