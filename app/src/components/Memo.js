import { useMemo, useState } from "react";

const Memo = () => {
    const [malak, setMalak] = useState("");
    const [Milad, setMilad] = useState("");

    const m = useMemo(() => {
        return '';
    }, [malak, Milad]);
    return (
        <>
            {m}
            <button onClick={() => setMalak("malak")}>malak</button>
            <button onClick={() => setMilad("milad")}>milad</button>
        </>
    );
}
export default Memo;