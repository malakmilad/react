//*Method 1: Fetch API with Promises
import { useState, useEffect } from "react";

// const FetchApi = () => {
//     const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

//     // State to hold fetched data
//     const [posts, setPosts] = useState([]);

//     useEffect(() => {

//         // Fetch data using Promise with the Fetch API
//         const fetchUsingPromiseWithFetchApi = () => {
//             fetch(BASE_URL) // Fetch data based on the current page
//                 .then((response) => response.json()) // Parse the response as JSON
//                 .then((data) => {
//                     setPosts(data); // Set the fetched data
//                 });
//         };

//         // Trigger fetching method on component mount
//         fetchUsingPromiseWithFetchApi();

//     }, []); // Run the effect only once on component mount

//     return (
//         <div className="container">
//             <h1>Fetching Data in React</h1>

//             {/* Display the fetched data */}
//             {posts.map((post) => (
//                 <div className="post" key={post.id}>
//                     <h3>{post.title}</h3>
//                     <p>{post.body}</p>
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default FetchApi;
//*Method 2: Fetch API with Async/Await


// const FetchApi = () => {
//     const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

//     // State to hold fetched data
//     const [posts, setPosts] = useState([]);

//     useEffect(() => {

//         // Fetch data using async/await with the Fetch API
//         const fetchUsingAsyncAwaitWithFetchApi = async () => {
//             const response = await fetch(BASE_URL);
//             const data = await response.json();
//             setPosts(data);
//         };

//         // Trigger fetching method on component mount
//         fetchUsingAsyncAwaitWithFetchApi();

//     }, []); // Run the effect only once on component mount

//     return (
//         <div className="container">
//             <h1>Fetching Data in React</h1>

//             {/* Display the fetched data */}
//             {posts.map((post) => (
//                 <div className="post" key={post.id}>
//                     <h3>{post.title}</h3>
//                     <p>{post.body}</p>
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default FetchApi;
//*Method 3: Axios with Promises
import axios from "axios"; // Import the Axios library

// const FetchApi = () => {
//     const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

//     // State to hold fetched data
//     const [posts, setPosts] = useState([]);

//     useEffect(() => {

//         // Fetch data using Promise with Axios
//         const fetchUsingPromiseWithAxios = () => {
//             axios
//                 .get(BASE_URL) // Fetch data based on the current page
//                 .then(({ data }) => {
//                     setPosts(data); // Set the fetched data
//                 });
//         };

//         // Trigger fetching method on component mount
//         fetchUsingPromiseWithAxios();

//     }, []); // Run the effect only once on component mount

//     return (
//         <div className="container">
//             <h1>Fetching Data in React</h1>

//             {/* Display the fetched data */}
//             {posts.map((post) => (
//                 <div className="post" key={post.id}>
//                     <h3>{post.title}</h3>
//                     <p>{post.body}</p>
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default FetchApi;
//*Method 4: Axios with Async/Await
// const FetchApi = () => {
//   const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

//   // State to hold fetched data
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {

//     // Fetch data using async/await with Axios
//     const fetchUsingAsyncAwaitWithAxios = async () => {
//         const { data } = await axios.get(BASE_URL);
//         setPosts(data); // Set the fetched data
//     };

//     // Trigger fetching method on component mount
//     fetchUsingAsyncAwaitWithAxios();

//   }, []); // Run the effect only once on component mount

//   return (
//     <div className="container">
//       <h1>Fetching Data in React</h1>

//       {/* Display the fetched data */}
//       {posts.map((post) => (
//         <div className="post" key={post.id}>
//           <h3>{post.title}</h3>
//           <p>{post.body}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default FetchApi;