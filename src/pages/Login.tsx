import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../firebase/firebaseService";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await loginUser(email, password);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Erreur de connexion");
    }
  }

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 40, alignItems: "center" }}>
      <form onSubmit={handleSubmit} style={{ width: 360, background: "#163", padding: 24, borderRadius: 6, color: "#fff" }}>
        <h2>Connectez-vous</h2>
        <label>Nom d'utilisateur ou email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        <label>Mot de passe</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        {error && <div style={{ color: "salmon" }}>{error}</div>}
        <button type="submit">Envoyer</button>
        <p>Pas encore de compte ? <Link to="/register">Créer</Link></p>
      </form>
    </div>
    </div>
  );
};

export default Login;


