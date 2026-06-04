import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", adresse: "", password: "", password_confirmation: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/products");
    } catch (err) {
      const errors = err.response?.data?.errors;
      setError(errors ? Object.values(errors).flat().join(" ") : "Impossible de créer le compte.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Nouveau client</span>
        <h1>Créer un compte</h1>
        {error && <div className="alert-error">{error}</div>}
        <label>Nom complet<input name="nom" value={form.nom} onChange={handleChange} required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
        <label>Téléphone<input name="telephone" value={form.telephone} onChange={handleChange} /></label>
        <label>Adresse<input name="adresse" value={form.adresse} onChange={handleChange} /></label>
        <label>Mot de passe<input type="password" name="password" value={form.password} onChange={handleChange} required minLength="6" /></label>
        <label>Confirmer mot de passe<input type="password" name="password_confirmation" value={form.password_confirmation} onChange={handleChange} required minLength="6" /></label>
        <button className="btn" type="submit" disabled={loading}>{loading ? "Création..." : "S'inscrire"}</button>
        <small>Vous avez déjà un compte ? <Link to="/login">Connexion</Link></small>
      </form>
    </main>
  );
}

export default Register;
