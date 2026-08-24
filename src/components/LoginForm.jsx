import { useState } from "react"
import { useNavigate } from "react-router-dom"

function LoginModal({ onClose, onLoginSuccess }) {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")


    const handleSubmit = (e) => {

        e.preventDefault()

        const savedUser = localStorage.getItem("user")

        if (!savedUser) {
            setError("Kayıtlı kullanıcı bulunamadı.")
            return
        }

        const user = JSON.parse(savedUser)


        if (
            user.email === email &&
            user.password === password
        ) {

            // LocalStorage
            localStorage.setItem("isLoggedIn", "true")

            // Navbar state'ini güncelle
            onLoginSuccess()

            // Dashboard
            navigate("/dashboard")

        } else {

            setError("E-posta veya şifre hatalı.")

        }
    }


    return (
        <div
            id="login-modal"
            onClick={onClose}
            className="modal-overlay"
        >

            <div
                id="login-modal-content"
                onClick={(e) => e.stopPropagation()}
                className="modal-content auth-modal-content"
            >

                <div
                    id="login-modal-header"
                    className="auth-modal-header"
                >

                    <div>

                        <h2
                            id="login-modal-title"
                            className="modal-title"
                        >
                            Giriş Yap
                        </h2>

                        <p className="modal-description">
                            Hesabına giriş yaparak aboneliklerini yönetebilirsin.
                        </p>

                    </div>


                    <button
                        id="login-modal-close"
                        type="button"
                        onClick={onClose}
                        className="icon-button auth-close-button"
                        aria-label="Modalı kapat"
                    >
                        ×
                    </button>

                </div>


                <form
                    id="login-form"
                    onSubmit={handleSubmit}
                    className="auth-form"
                >

                    {/* Email */}

                    <div className="auth-form-group">

                        <label
                            htmlFor="login-email"
                            className="form-label"
                        >
                            E-posta
                        </label>

                        <input
                            id="login-email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ornek@mail.com"
                            autoComplete="email"
                            className="form-input"
                            required
                        />

                    </div>


                    {/* Şifre */}

                    <div className="auth-form-group">

                        <label
                            htmlFor="login-password"
                            className="form-label"
                        >
                            Şifre
                        </label>

                        <input
                            id="login-password"
                            name="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            className="form-input"
                            required
                        />

                    </div>


                    {/* Hata */}

                    {error && (
                        <p
                            id="login-error"
                            className="form-error"
                        >
                            {error}
                        </p>
                    )}


                    {/* Submit */}

                    <button
                        id="login-submit"
                        type="submit"
                        className="btn btn-primary auth-submit-button"
                    >
                        Giriş Yap
                    </button>

                </form>

            </div>

        </div>
    )
}

export default LoginModal