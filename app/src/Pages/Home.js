import { Helmet } from "react-helmet-async";
import Seo from "../components/Seo";

const Home = () => {
    //?you can use rfc short cut or rafce or rafc
    return (
        <div>
            <Seo title="home" description="home" name="home" type="home" />
            <h1>home</h1>
        </div>
    );
}
export default Home;