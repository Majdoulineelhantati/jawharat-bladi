import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { localProducts } from "../data/products";

function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return localProducts;
    return localProducts.filter((p) => (p.nom || p.name || "").toLowerCase().includes(keyword));
  }, [search]);

  return (
    <main className="container products-page">
      <div className="page-heading">
        <span className="eyebrow">Collection Premium</span>
        <h1>Produits</h1>
        <p>Découvrez nos bijoux marocains traditionnels avec images et vidéos.</p>
      </div>

      <div className="products-toolbar">
        <input
          type="search"
          placeholder="Rechercher un bijou..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <small>Images et vidéos locales activées</small>
      </div>

      <div className="products-grid">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id || p.slug} product={p} />
        ))}
      </div>
    </main>
  );
}

export default Products;
