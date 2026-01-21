
const PostList = ({ posts, deletePost }) => {
    return (
        <table className="table">
            <thead>
                <tr>
                    <th scope="col-3">#</th>
                    <th scope="col-3">Title</th>
                    <th scope="col-3">Body</th>
                    <th scope="col-3">Actions</th>
                </tr>
            </thead>
            <tbody>
                {posts.map((post, index) => (
                    <tr key={index}>
                        <th scope="row">{post.id}</th>
                        <td>{post.title}</td>
                        <td>{post.body}</td>
                        <td>
                            <button onClick={() => deletePost(post.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};
export default PostList;
