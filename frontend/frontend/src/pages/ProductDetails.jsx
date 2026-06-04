import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";
import { findLocalProduct } from "../data/products";

const formatPrice = (value) => new Intl.NumberFormat("fr-MA").format(Number(value || 0));

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = findLocalProduct(id);

  const openWhatsApp = async () => {
    const text = `Salam, bghit nswel 3la produit: ${product.nom || product.name} - prix ${formatPrice(product.prix || product.price)} DH`;
    try {
      const { data } = await api.post("/whatsapp/contact", {
        product_id: product.id,
        product_name: product.nom || product.name,
        message: text,
      });
      window.open(data.url, "_blank", "noopener,noreferrer");
    } catch {
      const phone = import.meta.env.VITE_WHATSAPP_PHONE || "212619439360";
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    }
  };

  if (!product) {
    return (
      <main className="container empty-state">
        <h2>Produit introuvable</h2>
        <Link className="btn" to="/products">Retour aux produits</Link>
      </main>
    );
  }

  const name = product.nom || product.name;
  const price = product.prix || product.price;

  return (
    <main className="container details-page">
      <section className="details-media">
        <img src={product.image} alt={name} />
        {product.video && (
          <video controls preload="metadata" poster={product.image}>
            <source src={product.video} type="video/mp4" />
            Votre navigateur ne supporte pas la vidéo.
          </video>
        )}
      </section>

      <section className="details-info">
        <span className="eyebrow">Jawharat Bladi</span>
        <h1>{name}</h1>
        <h2>{formatPrice(price)} DH</h2>
        <p>{product.description || "Bijou traditionnel marocain, élégant et authentique."}</p>

        <button className="btn" onClick={() => { addToCart({ ...product, name, price }); alert("Produit ajouté au panier ✅"); }}>
          Ajouter au panier
        </button>
        <button className="btn btn-whatsapp" onClick={openWhatsApp}>
          Commander via WhatsApp
        </button>
      </section>
    </main>
  );
}

export default ProductDetails;
