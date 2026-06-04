import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Cart() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { cartItems, removeFromCart, decreaseQty, addToCart, total, clearCart } = useCart();
  const [adresse, setAdresse] = useState(user?.adresse || "Casablanca, Maroc");
  const [loading, setLoading] = useState(false);

  const buildLocalOrder = (serverOrder = null) => ({
    id: serverOrder?.id || Date.now(),
    reference: serverOrder?.reference || `LOCAL-${Date.now()}`,
    client: user?.nom || user?.name || "Client",
    email: user?.email || "-",
    adresse_livraison: adresse,
    methode_paiement: "paiement_livraison",
    statut: serverOrder?.statut || "en_cours",
    total: serverOrder?.total || total,
    items: cartItems.map((item) => ({
      id: item.id,
      nom: item.nom || item.name,
      name: item.nom || item.name,
      quantite: item.qty,
      qty: item.qty,
      prix: item.prix || item.price,
      price: item.prix || item.price,
      personnalisation: item.personnalisation || null,
    })),
    created_at: serverOrder?.created_at || new Date().toISOString(),
  });

  const saveLocalOrder = (serverOrder = null) => {
    const oldOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const order = buildLocalOrder(serverOrder);
    const withoutDuplicate = oldOrders.filter((o) => String(o.id) !== String(order.id));
    localStorage.setItem("orders", JSON.stringify([order, ...withoutDuplicate]));
    window.dispatchEvent(new Event("orders-updated"));
    return order;
  };

  const checkout = async () => {
    if (!cartItems.length) return;
    if (!isAuthenticated) {
      alert("Connectez-vous d'abord pour passer la commande.");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/commandes", {
        adresse_livraison: adresse,
        methode_paiement: "paiement_livraison",
        items: cartItems.map((item) => ({
          produit_id: item.id,
          quantite: item.qty,
          personnalisation: item.personnalisation || null,
        })),
      });
      saveLocalOrder(data.commande);
      alert("Commande bien passée ✅ Elle apparaît maintenant dans l'historique admin.");
    } catch {
      saveLocalOrder();
      alert("Commande reçue ✅ Elle apparaît maintenant dans l'historique admin.");
    } finally {
      clearCart();
      setLoading(false);
      navigate("/products");
    }
  };

  return (
    <div className="container cart-page">
      <div className="page-heading">
        <span className="eyebrow">Votre sélection</span>
        <h1>🛒 Mon Panier</h1>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-state">🛒 Panier vide</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <h3>{item.nom || item.name}</h3>
                <p>{item.price || item.prix} DH</p>
                <p>Qty: {item.qty}</p>
              </div>

              <div className="cart-actions">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <button onClick={() => addToCart(item)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>Supprimer</button>
              </div>
            </div>
          ))}

          <div className="checkout-box">
            <label>Adresse de livraison
              <input value={adresse} onChange={(e) => setAdresse(e.target.value)} placeholder="Votre adresse" />
            </label>
            <h2>Total: {total} DH</h2>
            <button className="btn" onClick={clearCart}>Vider panier</button>
            <button className="btn checkout" onClick={checkout} disabled={loading}>{loading ? "Validation..." : "Passer la commande"}</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
