const Home = () => {
    const param = (fir, sec) => {
        console.log(fir, sec)
    };
    return (
        <>
            <h1> home </h1>
            <button onClick={param('malak', 'milad')}>click me</button>
            <button onClick={() => param('farid','said')}>click </button>

        </>
    );
}
export default Home;