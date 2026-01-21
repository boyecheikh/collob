import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../firebase/firebaseService";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const user = await registerUser(email, password, displayName);
      // redirect to dashboard
      console.log('connected user', user)
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'inscription");
    }
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", paddingTop: 40 }}>
      <form onSubmit={handleSubmit} style={{ width: 360, background: "#fff", padding: 24, borderRadius: 6 }}>
        <h2>S'inscrire</h2>
        
        <div className="form-group auth-form-group">
          <label>Nom</label>
          <input className="form-control" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        </div>

        <div className="form-group auth-form-group">
          <label>Email</label>
          <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        </div>

        <div className="form-group auth-form-group">
          <label>Mot de passe</label>
          <input className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        </div>

        {error && <div className="form-group auth-form-group" style={{ color: "red" }}>{error}</div>}

        <div className="form-group auth-form-group" style={{marginTop: '10px'}}>
          <button className="btn btn-success auth-submit-btn" type="submit">S'inscrire</button>
        </div>

        <p>Déjà un compte ? <Link to="/login">Connexion</Link></p>
      </form>
    </div>
  );
};

export default Register;
