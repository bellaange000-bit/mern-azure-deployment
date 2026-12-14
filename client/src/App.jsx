import { useEffect, useState } from "react";

const API = "/api/users";

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Charge la liste des utilisateurs depuis l'API
  const load = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch {
      setError("Impossible de charger les utilisateurs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Ajoute un utilisateur via POST
  const add = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          age: form.age ? Number(form.age) : undefined,
        }),
      });
      if (!res.ok) throw new Error();
      setForm({ name: "", email: "", age: "" });
      load();
    } catch {
      setError("Erreur lors de l'ajout (email déjà utilisé ?).");
    }
  };

  // Supprime un utilisateur via DELETE
  const remove = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="container">
      <header>
        <h1>Gestion des utilisateurs</h1>
        <p className="subtitle">Application MERN déployée sur Microsoft Azure</p>
      </header>

      <form onSubmit={add} className="form">
        <input
          placeholder="Nom"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Âge"
          type="number"
          min="0"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <button type="submit">Ajouter</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="empty">Chargement…</p>
      ) : (
        <ul className="list">
          {users.length === 0 && (
            <li className="empty">Aucun utilisateur pour l'instant.</li>
          )}
          {users.map((u) => (
            <li key={u._id}>
              <span>
                <strong>{u.name}</strong> — {u.email}
                {u.age ? ` · ${u.age} ans` : ""}
              </span>
              <button className="del" onClick={() => remove(u._id)}>
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
