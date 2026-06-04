import { Link } from "react-router-dom";
//format price kt9ad forme dyl prix kyban m9ad
const formatPrice = (value) => new Intl.NumberFormat("fr-MA").format(Number(value || 0));

function ProductCard({ product }) {
  const id = product.slug || product.id;
  const name = product.nom || product.name;
  const price = product.prix || product.price;

  return (
    <article className="product-card">
      <Link to={`/products/${id}`} className="product-media-link" aria-label={`Voir ${name}`}>
      
        <img src={product.image} alt={name} loading="lazy" />
      </Link>

      <div className="product-card-body">
        {product.badge && <span className="badge">{product.badge}</span>}
        <h3>{name}</h3>
        <p>{formatPrice(price)} DH</p>

        <Link to={`/products/${id}`} className="btn card-btn">
          Voir détails
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
