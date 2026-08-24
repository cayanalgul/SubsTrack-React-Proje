import { Navigate, Outlet } from "react-router-dom";


function IsLogged() {

    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default IsLogged;