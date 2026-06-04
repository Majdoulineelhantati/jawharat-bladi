import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const statusLabels = {
  en_attente: "En attente",
  en_cours: "En cours",
  confirmee: "Confirmée",
  en_preparation: "En préparation",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
};

const statusOptions = [
  { value: "en_cours", label: "En cours" },
  { value: "livree", label: "Livrée" },
  { value: "annulee", label: "Annulée" },
];

function getLocalOrders() {
  return JSON.parse(localStorage.getItem("orders") || "[]");
}

function mergeOrders(apiOrders, localOrders) {
  const map = new Map();
  [...localOrders, ...apiOrders].forEach((order) => {
    if (order?.id) map.set(String(order.id), order);
  });
  return Array.from(map.values()).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
}

function normalizeOrders(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function AdminDashboard() {
  const { logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const stats = useMemo(() => ({
    total: orders.length,
    enCours: orders.filter((o) => ["en_attente", "en_cours", "confirmee", "en_preparation", "expediee"].includes(o.statut)).length,
    livrees: orders.filter((o) => o.statut === "livree").length,
    annulees: orders.filter((o) => o.statut === "annulee").length,
  }), [orders]);

  useEffect(() => {
    let ignore = false;
    async function loadOrders() {
      try {
        const { data } = await api.get("/admin/commandes");
        if (!ignore) setOrders(mergeOrders(normalizeOrders(data), getLocalOrders()));
      } catch {
        const localOrders = getLocalOrders();
        if (!ignore) {
          setOrders(localOrders);
          setMessage("Mode local: Laravel n'est pas connecté, affichage des commandes sauvegardées dans le navigateur.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadOrders();
    window.addEventListener("orders-updated", loadOrders);
    return () => { ignore = true; window.removeEventListener("orders-updated", loadOrders); };
  }, []);

  const updateStatus = async (orderId, statut) => {
    const previous = orders;
    const updated = orders.map((order) => order.id === orderId ? { ...order, statut } : order);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));

    try {
      await api.patch(`/admin/commandes/${orderId}/statut`, { statut });
      setMessage("État de la commande modifié avec succès ✅");
    } catch {
      setOrders(updated);
      localStorage.setItem("orders", JSON.stringify(updated));
      setMessage("État modifié en mode local ✅");
      if (!updated.length) setOrders(previous);
    }
  };

  const handleLogout = async () => {
    await logout();
    alert("Vous êtes sortie du côté admin ✅");
    window.location.href = "/login";
  };

  return (
    <main className="container admin-page">
      <div className="admin-header">
        <div>
          <span className="eyebrow">Côté Admin</span>
          <h1>📦 Historique des commandes</h1>
          <p>Gérez les commandes passées et changez l'état: livrée, en cours ou annulée.</p>
        </div>
        <button className="btn btn-small" onClick={handleLogout}>Logout</button>
      </div>

      {message && <div className="alert-success">{message}</div>}

      <section className="stats-grid">
        <div><b>{stats.total}</b><span>Total commandes</span></div>
        <div><b>{stats.enCours}</b><span>En cours</span></div>
        <div><b>{stats.livrees}</b><span>Livrées</span></div>
        <div><b>{stats.annulees}</b><span>Annulées</span></div>
      </section>

      {loading ? <p className="empty-state">Chargement...</p> : orders.length === 0 ? (
        <p className="empty-state">Aucune commande pour le moment.</p>
      ) : (
        <div className="orders-table-wrap">
          <table className="orders-table">
            <thead>
              <tr>
                <th>N°</th>
                <th>Client</th>
                <th>Produits</th>
                <th>Total</th>
                <th>Adresse</th>
                <th>État</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.user?.nom || order.client || order.nom || "Client"}</td>
                  <td>
                    {(order.lignes || order.items || []).map((item, index) => (
                      <span className="order-product" key={index}>
                        {item.produit?.nom || item.name || item.nom || item.produit_name || "Produit"} × {item.quantite || item.qty || 1}
                      </span>
                    ))}
                  </td>
                  <td>{Number(order.total || 0).toLocaleString("fr-MA")} DH</td>
                  <td>{order.adresse_livraison || order.adresse || "-"}</td>
                  <td>
                    <select value={order.statut || "en_cours"} onChange={(e) => updateStatus(order.id, e.target.value)}>
                      {statusOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                    <span className={`status-pill ${order.statut || "en_cours"}`}>{statusLabels[order.statut] || "En cours"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default AdminDashboard;
