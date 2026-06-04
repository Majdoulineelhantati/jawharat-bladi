import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await login(form.email.trim(), form.password);
      if (user?.role === "admin") navigate("/admin");
      else navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Email ou mot de passe incorrect.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Espace sécurisé</span>
        <h1>🔐 Connexion</h1>
        <p>Connectez-vous pour accéder à votre espace. L'accès admin est réservé à la propriétaire du site.</p>

        {error && <div className="alert-error">{error}</div>}

        <label>
          Gmail
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Votre Gmail" required />
        </label>

        <label>
          Mot de passe
          <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Votre mot de passe" required />
        </label>

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>

        <small>Pas encore de compte client ? <Link to="/register">Créer un compte</Link></small>
      </form>
    </main>
  );
}

export default Login;
