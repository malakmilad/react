import { useParams } from "react-router-dom";

const Profile = () => {
    const param = useParams();
    console.log(param)
    return (
        <h1>profile number is {param.id}</h1>
    );
}
export default Profile;