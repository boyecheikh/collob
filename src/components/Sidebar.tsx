import React from "react";
import { Link } from "react-router-dom";

// Définition des props: onSelect est conservé pour les actions spéciales comme créer un workspace.
type Props = {
    // onSelect prend ici un type littéral pour être plus précis.
    onSelect: (key: 'createWorkspace') => void;
    onLogout: () => void;
};

const Sidebar: React.FC<Props> = ({ onSelect, onLogout }) => {

    // Style de base pour les liens de navigation (similaire à un bouton)
    const navItemStyle: React.CSSProperties = {
        padding: '10px 15px',
        marginBottom: '8px',
        borderRadius: '4px',
        textDecoration: 'none',
        color: '#fff',
        background: '#10ac84', // Couleur de fond pour les liens
        display: 'block',
        textAlign: 'left',
        cursor: 'pointer'
    };
    
    // Style pour le bouton d'action spécial
    const actionButtonStyle: React.CSSProperties = {
        padding: '10px 15px',
        marginBottom: '8px',
        borderRadius: '4px',
        textDecoration: 'none',
        color: '#fff',
        background: '#28a745', // Couleur d'action
        display: 'block',
        width: '100%',
        border: 'none',
        cursor: 'pointer'
    };

    return (
        // Utilisez des styles plus lisibles pour la sidebar
        <aside style={{ width: 220, padding: 16, background: "#343a40", color: "#fff", minHeight: '100vh' }}>
            
            <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>COLLAB </h3>
            
            <nav>
                {/* REMPLACEMENT : Les boutons sont remplacés par des <Link> */}
                <Link to="/dashboard" style={navItemStyle}>
                    Dashboard
                </Link>
                
                <Link to="/kanban" style={navItemStyle}>
                    Kanban
                </Link>
                
                <Link to="/notes" style={navItemStyle}>
                    Notes
                </Link>
                
                
                <Link to="/comments" style={navItemStyle}>
                    Commentaires
                </Link>
                


                <Link to="/settings" style={navItemStyle}>
                    Paramètres
                </Link>

                {/* Bouton d'action pour créer un Workspace (conserve onSelect) */}
                <div style={{ marginTop: 20 }}>
                    <button onClick={() => onSelect("createWorkspace")} style={actionButtonStyle}>
                        + Créer Workspace
                    </button>
                </div>
            </nav>

            {/* Bouton de Déconnexion (conserve onLogout) */}
            <div style={{ marginTop: 40 }}>
                <button 
                    onClick={onLogout} 
                    style={{ ...actionButtonStyle, background: '#dc3545' }}
                >
                    Déconnexion
                </button>
            </div>
            
        </aside>
    );
};

export default Sidebar;