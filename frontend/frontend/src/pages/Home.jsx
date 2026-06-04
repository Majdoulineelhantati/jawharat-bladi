// src/pages/Home.jsx
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="home-container">
      {/* القسم الرئيسي (Hero) */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Jawharat Bladi</h1>
          <h2>Jawhara Bladi</h2>
          <p>
            L'élégance des bijoux en or 18 carats et l'héritage du dhab Imaghribi
          </p>
          <Link to="/products">
            <button className="btn-decouvrir">Découvrir nos bijoux artisanaux</button>
          </Link>
        </div>
      </section>

      {/* قسم التاريخ */}
      <section className="history-section">
        <div className="container">
          <h2 className="history-title">📜 Historique Jawhara Bladi</h2>
          <div className="history-content">
            <p>
              Depuis des siècles, l'artisanat marocain du bijou brille par son authenticité.
              Le <strong>dhab Imaghribi</strong> (or marocain) et l'argent sont travaillés
              avec un savoir-faire unique transmis de génération en génération.
              Chaque pièce raconte une histoire : symbole de richesse, de protection
              et d'identité culturelle. Découvrez l'héritage des bijoutiers de Fès,
              Marrakech et Tiznit qui façonnent l'élégance intemporelle du Maroc.
            </p>
            <div className="history-image">
              
              <p className="image-caption">Bijoux traditionnels marocains</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pied de page (Footer) */}
      <footer className="footer">
        <div className="footer-nav">
          <Link to="/">Accueil</Link>
          <Link to="/products">Produits</Link>
          <Link to="/cart">Panier</Link>
          <Link to="/login">Login</Link>
          <Link to="/custom-design">Design personnalisé</Link>
        </div>
       
        <div className="footer-contact">
          <p>📞 +212 6 19 43 93 60 | 📧 contact@jawharabladi.ma</p>
          <a className="whatsapp-link" href="https://wa.me/212619439360" target="_blank" rel="noreferrer">Contacter WhatsApp</a>
        </div>
        <div className="footer-copyright">
          <p>Jawhara Bladi © 2026 — Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;