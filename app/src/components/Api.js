import axios from "axios";
import { useEffect, useState } from "react";

const Api = () => {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        axios({
            method: 'get',
            url: 'https://jsonplaceholder.typicode.com/users',
        })
            .then((response) => {
                setUsers(response.data)
                console.log(response.data)
            });
    }, [])

    return (
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">id</th>
                    <th scope="col">username</th>
                    <th scope="col">name</th>
                    <th scope="col">email</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user, index) => (
                    <tr key={index}>
                        <th scope="row">{user.id}</th>
                        <td>{user.username}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                    </tr>
                ))}

            </tbody>
        </table>
    );
}
export default Api;