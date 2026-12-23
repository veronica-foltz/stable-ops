import { useState } from "react";
import api from "../services/api";
import "../styles/Login.css";

import { useNavigate } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setErrorMessage("");

            const formData = new URLSearchParams();
            formData.append("username", username);
            formData.append("password", password);

            const response = await api.post("/login", formData);

            localStorage.setItem(
                "access_token",
                response.data.access_token
            );

            localStorage.setItem("username", username);

            navigate("/dashboard");
        } catch (error) {
            setErrorMessage("Unable to sign in. Please check your details or try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGuestLogin = async () => {
        try {
            setLoading(true);
            setErrorMessage("");

            const formData = new URLSearchParams();
            formData.append("username", "guest");
            formData.append("password", "guest123");

            const response = await api.post("/login", formData);

            localStorage.setItem(
                "access_token",
                response.data.access_token
            );

            localStorage.setItem("username", "Guest");

            navigate("/dashboard");
        } catch (error) {
            setErrorMessage("Unable to sign in. Please check your details or try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-shell">
            <section className="login-brand"><div className="login-wordmark">Stable Ops</div><div className="login-kicker">EQUINE MANAGEMENT</div><div className="login-brand-copy"><h1>Your stable,<br />simplified.</h1><p>Exceptional care. Seamless operations.</p></div><svg className="login-estate" viewBox="0 0 360 160" fill="none" aria-hidden="true"><path d="M0 120 Q90 60 180 110 T360 90 V160 H0Z" fill="#ffffff15"/><path d="M160 118 V63 L226 20 L292 63 V118 M150 67 L226 15 L302 67 M210 118 V80 H242 V118 M174 76 H192 V94 H174Z M260 76 H278 V94 H260Z M0 115 H145 M0 130 H145 M310 115 H360 M310 130 H360" stroke="#ffffff88" strokeWidth="2"/></svg></section>
            <section className="login-container">
            <div className="login-kicker">YOUR WORKSPACE</div>
            <h2>Welcome back.</h2><p className="login-intro">Sign in to manage your horses, team and daily operations.</p>
            {errorMessage && <p role="alert" className="login-error">{errorMessage}</p>}

            <form onSubmit={handleLogin}>
                <div>
                    <label htmlFor="login-username">Username</label>
                    <input
                        id="login-username" autoComplete="username" required type="text"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                    />
                </div>


                <div>
                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password" autoComplete="current-password" required type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />
                </div>


                <button type="submit"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign in"}
                </button>

                <button
                    type="button"
                    className="guest-button"
                    onClick={handleGuestLogin}
                    disabled={loading}
                >
                    {loading ? "Starting demo..." : "Explore guest demo"}
                </button>
            </form>
            <p className="login-note">Explore the platform without creating an account.</p>
            </section>
        </main>
    );
}

export default Login;