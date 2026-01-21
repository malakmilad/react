import useSWR from "swr";

//*Stale While Revalidate
const Swr = () => {
    const fetcher = (...args) => {
        fetch(...args).then((res) => res.json())
    }
    //* const { data, error, isLoading, isValidating, mutate } = useSWR(key, fetcher, options);
    const { data } = useSWR('https://jsonplaceholder.typicode.com/posts', fetcher);
    return (
        <h1>{data}</h1>
    );

}

export default Swr;