import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

import LoginModal from "./LoginForm"
import RegisterModal from "./RegisterForm"
import logo from "../assets/images/logo.png"

export const Navbar = () => {

    const navigate = useNavigate()

    const [loginOpen, setLoginOpen] = useState(false)
    const [registerOpen, setRegisterOpen] = useState(false)

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    )

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    )


    const handleLoginOpen = () => {
        setLoginOpen(true)
        setRegisterOpen(false)
    }


    const handleRegisterOpen = () => {
        setRegisterOpen(true)
        setLoginOpen(false)
    }


    const handleLoginSuccess = () => {
        setIsLoggedIn(true)
        setLoginOpen(false)
    }


    const handleRegisterSuccess = () => {
        setIsLoggedIn(true)
        setRegisterOpen(false)
    }


    const handleLogout = () => {

        localStorage.removeItem("isLoggedIn")

        setIsLoggedIn(false)

        navigate("/")
    }


    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    )

    useEffect(() => {

        if (darkMode) {

            document.documentElement.classList.add("dark")

            localStorage.setItem(
                "theme",
                "dark"
            )

        } else {

            document.documentElement.classList.remove("dark")

            localStorage.setItem(
                "theme",
                "light"
            )

        }

    }, [darkMode])


    const handleThemeToggle = () => {
        setDarkMode((prev) => !prev)
    }


    return (
        <>

            <nav
                id="main-navbar"
                className="navbar"
            >

                <div
                    id="navbar-container"
                    className="navbar-container max-w-375 mx-auto px-8"
                >

                    {/* Logo + Brand */}

                    <div className="navbar-left">

                        <button
                            id="navbar-logo-button"
                            type="button"
                            onClick={() => navigate("/")}
                            className="navbar-logo-button"
                        >

                            <img
                                id="navbar-logo"
                                className="navbar-logo"
                                src={logo}
                                alt="SubsTrack Logo"
                            />

                        </button>


                        <button
                            id="navbar-brand"
                            type="button"
                            onClick={() => navigate("/")}
                            className="navbar-brand"
                        >
                            SubsTrack
                        </button>

                    </div>


                    {/* Sağ taraf */}

                    <div
                        id="navbar-actions"
                        className="navbar-actions"
                    >



                        {!isLoggedIn ? (

                            <>

                                <button
                                    id="login-button"
                                    type="button"
                                    onClick={handleLoginOpen}
                                    className="btn btn-secondary"
                                >
                                    Giriş Yap
                                </button>


                                <button
                                    id="register-button"
                                    type="button"
                                    onClick={handleRegisterOpen}
                                    className="btn btn-primary"
                                >
                                    Kayıt Ol
                                </button>

                            </>

                        ) : (

                            <>

                                <div className="navbar-user">

                                    <div className="navbar-user-avatar">
                                        {user?.name?.charAt(0)?.toUpperCase()}
                                    </div>

                                    <span
                                        id="navbar-username"
                                        className="navbar-username"
                                    >
                                        {user?.name}
                                    </span>

                                </div>


                                <button
                                    id="logout-button"
                                    type="button"
                                    onClick={handleLogout}
                                    className="btn btn-secondary navbar-logout"
                                >
                                    Çıkış Yap
                                </button>

                            </>
                        )

                        }
                        <>
                            <button
                                id="theme-toggle"
                                type="button"
                                onClick={handleThemeToggle}
                                className="theme-toggle"
                                aria-label={
                                    darkMode
                                        ? "Açık moda geç"
                                        : "Karanlık moda geç"
                                }
                            >
                                {darkMode ? "☀" : "☾"}
                            </button>
                        </>

                    </div>

                </div>

            </nav>


            {loginOpen && (
                <LoginModal
                    onClose={() => setLoginOpen(false)}
                    onLoginSuccess={handleLoginSuccess}
                />
            )}


            {registerOpen && (
                <RegisterModal
                    onClose={() => setRegisterOpen(false)}
                    onRegisterSuccess={handleRegisterSuccess}
                />
            )}

        </>
    )
}