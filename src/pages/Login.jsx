import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useNotify } from "../context/NotificationContext";

function Login() {
    const { setUser } = useAuth();
    const notify = useNotify();
    const navigate = useNavigate();
    const [isNew, setIsNew] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", password: "" });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const user = isNew ? await register(form) : await login(form);
            setUser(user);
            notify(`Welcome, ${user.name}!`);
            navigate(user.role === "admin" ? "/admin" : "/menu");
        } catch (err) {
            notify(err.message, "error");
        }
    }

    return (
        <div>
            <h1>{isNew ? "Create an account" : "Log in"}</h1>
            <form onSubmit={handleSubmit}>
                {isNew && (
                    <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
                )}
                <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
                <button type="submit">{isNew ? "Register" : "Log in"}</button>
            </form>
            <button onClick={() => setIsNew(!isNew)}>
                {isNew ? "I already have an account" : "I need an account"}
            </button>
        </div>
    );
}

export default Login;