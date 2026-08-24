import { useState } from "react"
import { useNavigate } from "react-router-dom"

function RegisterModal({ onClose, onRegisterSuccess }) {

    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const handleSubmit = (e) => {

        e.preventDefault()

        const user = {
            name: name,
            email: email,
            password: password
        }


        // Kullanıcıyı kaydet
        localStorage.setItem(
            "user",
            JSON.stringify(user)
        )


        // Giriş yapılmış olarak işaretle
        localStorage.setItem(
            "isLoggedIn",
            "true"
        )


        // Navbar state'ini güncelle
        onRegisterSuccess()


        // Dashboard'a git
        navigate("/dashboard")

    }


    return (
        <div
            id="register-modal"
            onClick={onClose}
            className="modal-overlay"
        >

            <div
                id="register-modal-content"
                onClick={(e) => e.stopPropagation()}
                className="modal-content auth-modal-content"
            >

                <div
                    id="register-modal-header"
                    className="auth-modal-header"
                >

                    <div>

                        <h2
                            id="register-modal-title"
                            className="modal-title"
                        >
                            Kayıt Ol
                        </h2>

                        <p className="modal-description">
                            Hesabını oluşturarak aboneliklerini takip etmeye başla.
                        </p>

                    </div>


                    <button
                        id="register-modal-close"
                        type="button"
                        onClick={onClose}
                        className="icon-button auth-close-button"
                        aria-label="Modalı kapat"
                    >
                        ×
                    </button>

                </div>


                <form
                    id="register-form"
                    onSubmit={handleSubmit}
                    className="auth-form"
                >

                    {/* Ad Soyad */}

                    <div
                        id="register-name-group"
                        className="auth-form-group"
                    >

                        <label
                            htmlFor="register-name"
                            className="form-label"
                        >
                            Ad Soyad
                        </label>

                        <input
                            id="register-name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            placeholder="Adınız Soyadınız"
                            autoComplete="name"
                            className="form-input"
                            required
                        />

                    </div>


                    {/* Email */}

                    <div
                        id="register-email-group"
                        className="auth-form-group"
                    >

                        <label
                            htmlFor="register-email"
                            className="form-label"
                        >
                            E-posta
                        </label>

                        <input
                            id="register-email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            placeholder="ornek@mail.com"
                            autoComplete="email"
                            className="form-input"
                            required
                        />

                    </div>


                    {/* Şifre */}

                    <div
                        id="register-password-group"
                        className="auth-form-group"
                    >

                        <label
                            htmlFor="register-password"
                            className="form-label"
                        >
                            Şifre
                        </label>

                        <input
                            id="register-password"
                            name="password"
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="••••••••"
                            autoComplete="new-password"
                            className="form-input"
                            required
                        />

                    </div>


                    {/* Submit */}

                    <button
                        id="register-submit"
                        type="submit"
                        className="btn btn-primary auth-submit-button"
                    >
                        Kayıt Ol
                    </button>

                </form>

            </div>

        </div>
    )
}

export default RegisterModal