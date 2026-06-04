import { useState } from "react";

function CustomDesign() {
  const [form, setForm] = useState({ nom: "", telephone: "", type: "Bague", description: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const sendDesign = (e) => {
    e.preventDefault();
    const phone = import.meta.env.VITE_WHATSAPP_PHONE || "212619439360";
    const message = `Salam, bghit model personnalisé\nNom: ${form.nom}\nTéléphone: ${form.telephone}\nType: ${form.type}\nDessin/description: ${form.description}`;
    alert("Demande de design personnalisée prête ✅");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="container custom-page">
      <div className="page-heading">
        <span className="eyebrow">Création spéciale</span>
        <h1>🎨 Design personnalisé</h1>
        <p>Le client peut expliquer ou dessiner l'idée du bijou qu'il veut: bague, collier, bracelet ou modèle traditionnel.</p>
      </div>

      <section className="custom-grid">
        <form className="auth-card" onSubmit={sendDesign}>
          <label>Nom complet
            <input name="nom" value={form.nom} onChange={handleChange} placeholder="Votre nom" required />
          </label>
          <label>Téléphone
            <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="06 xx xx xx xx" required />
          </label>
          <label>Type de bijou
            <select name="type" value={form.type} onChange={handleChange}>
              <option>Bague</option><option>Collier</option><option>Bracelet</option><option>Boucles d'oreilles</option><option>Autre</option>
            </select>
          </label>
          <label>Dessin / description
            <textarea name="description" value={form.description} onChange={handleChange} rows="7" placeholder="Exemple: bague en or avec initiales, pierre verte, style marocain..." required />
          </label>
          <button className="btn" type="submit">Envoyer le design via WhatsApp</button>
        </form>

        <div className="design-preview">
          <div className="jewel-sketch">💍</div>
          <h2>Votre modèle unique</h2>
          <p>Ajoutez les détails: matière, couleur, pierre, gravure, taille et style. Notre équipe prépare ensuite le modèle personnalisé.</p>
        </div>
      </section>
    </main>
  );
}

export default CustomDesign;
