import { useState } from "react";

const Form = () => {
    const [name, setname] = useState();
    const submit = (e) => {
        e.preventDefault();
        console.log(name);
    }
    const change = (e) => {
        setname(e.target.value);
    }
    return (
        <form onSubmit={submit}>
            <input type="text" placeholder="enter name" name="name" onChange={change} />
            <br />
            <button type="submit">submit</button>
            <h1>{name}</h1>
        </form>
    );
}
export default Form;