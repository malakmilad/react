import { Outlet } from "react-router-dom";
import Navbar from "./navbar";
import { Helmet, HelmetProvider } from "react-helmet-async";

const Layout = () => {
    return (
        <HelmetProvider>
            <Navbar />
            <Outlet />
        </HelmetProvider>
    );
}
export default Layout