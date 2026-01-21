
// import React, { useEffect, useState } from "react";
// import Sidebar from "../components/Sidebar";
// import ProtectedRoute from "../components/ProtectedRoute";
// import { Link } from "react-router-dom"; 
// import { useAuth } from "../hooks/useAuth";
// import { useWorkspace } from "../context/WorkspaceContext"; 
// import { logoutUser, createWorkspace, getUserWorkspaces } from "../firebase/firebaseService";


// // --- Définition du style pour les raccourcis (QuickLinkStyle) ---
// const QuickLinkStyle: React.CSSProperties = {
//     background: "#e0c", 
//     padding: 16, 
//     minHeight: 120,
//     textDecoration: 'none', 
//     color: 'white',        
//     borderRadius: '8px',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'center',
//     boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//     cursor: 'pointer',
// };


// const DashboardContent: React.FC = () => {
//     const { user } = useAuth();
//     // 1. Appel du hook qui doit exister et être bien exporté
//     const { selectWorkspace, activeWorkspaceId } = useWorkspace(); 
    
//     const [workspaces, setWorkspaces] = useState<any[]>([]);

//     // Fonction pour charger les Workspaces
//     const fetchWorkspaces = async (uid: string) => {
//         try {
//             const ws = await getUserWorkspaces(uid);
//             setWorkspaces(ws);
//             console.log("Workspaces chargés dans le Dashboard:", ws);
            
//             // Si c'est la première fois qu'on charge, et qu'il y a des workspaces, 
//             // on sélectionne le premier par défaut.
//             if (ws.length > 0 && !activeWorkspaceId) {
//                 selectWorkspace(ws[0].id);
//             }
            
//         } catch (error) {
//             console.error("Erreur lors du chargement des workspaces:", error);
//         }
//     };

//     // Chargement des workspaces
//     useEffect(() => {
//         if (user?.uid) {
//             fetchWorkspaces(user.uid);
//         }
//     }, [user, activeWorkspaceId]); 

//     // Fonction de sélection de l'espace de travail (au clic sur le <li>)
//     const handleWorkspaceClick = (workspaceId: string) => {
//         selectWorkspace(workspaceId);
//     };
    
//     async function handleLogout() {
//         await logoutUser();
//     }

//     async function handleCreateWorkspace() {
//         if (!user) return;
        
//         const newWorkspaceTitle = prompt("Entrez un nom pour le nouvel espace de travail:");

//         if (newWorkspaceTitle) {
//             console.log("newWorkspaceTitle", newWorkspaceTitle);    
//             try {
//                 let s = await createWorkspace(user.uid, newWorkspaceTitle); 
//                 console.log("Workspace créé avec l'ID:", s);
//                 fetchWorkspaces(user.uid); 
//             } catch (error) {
//                 console.error("Erreur de création:", error);
//                 alert("Erreur lors de la création du workspace."); 
//             }
//         }
//     }


//     return (
//         <div style={{ display: "flex", minHeight: "100vh" }}>
//             <Sidebar onSelect={(k) => {
//                 if (k === "createWorkspace") handleCreateWorkspace();
//             }} onLogout={handleLogout} />

//             <main style={{ flex: 1, padding: 24 }}>
//                 <div style={{ marginBottom: 12 }}>
//                     <input placeholder="rechercher" style={{ padding: 8, minWidth: 300 }} />
//                 </div>

//                 <h2>WELCOME, {user?.email}</h2>
//                 {activeWorkspaceId && (
//                     <p style={{ color: 'blue', fontWeight: 'bold' }}>
//                         Espace de travail ACTIF : {activeWorkspaceId}
//                     </p>
//                 )}


//                 <section>
                    
//                     {/* --- Raccourcis cliquables (Kanban, Notes, etc.) --- */}
//                     <div style={{ 
//                         display: "grid", 
//                         gridTemplateColumns: "1fr 1fr", 
//                         gap: 20, 
//                         marginTop: 20 
//                     }}>
                        
//                         <Link to="/kanban" style={QuickLinkStyle}>
//                             <strong>🎯 Kanban</strong>
//                             <p style={{ margin: 0, fontSize: '14px' }}>Créer et suivre tes activités.</p>
//                         </Link>
                        
//                         <Link to="/notes" style={QuickLinkStyle}>
//                             <strong>📝 Notes</strong>
//                             <p style={{ margin: 0, fontSize: '14px' }}>Rédiger des notes et des mémos.</p>
//                         </Link>
                        
//                         <Link to="/members" style={QuickLinkStyle}>
//                             <strong>👥 Membres Connectés</strong>
//                             <p style={{ margin: 0, fontSize: '14px' }}>Voir qui travaille avec toi.</p>
//                         </Link>
                        
//                         <Link to="/notifications" style={QuickLinkStyle}>
//                             <strong>🔔 Notification</strong>
//                             <p style={{ margin: 0, fontSize: '14px' }}>Consulter les dernières alertes.</p>
//                         </Link>
//                     </div>
        
//                     {/* --- Liste des Workspaces --- */}
//                     <h3 style={{ marginTop: '40px' }}>Workspaces</h3>
//                     <ul>
//                         {workspaces.map(w => (
//                             <li 
//                                 key={w.id}
//                                 onClick={() => handleWorkspaceClick(w.id)} // Sélectionne l'ID au clic
//                                 style={{ 
//                                     cursor: 'pointer', 
//                                     marginBottom: 5, 
//                                     padding: 8, 
//                                     border: `1px solid ${w.id === activeWorkspaceId ? 'blue' : '#ccc'}`, // Mise en évidence
//                                     backgroundColor: w.id === activeWorkspaceId ? '#e6f7ff' : 'white',
//                                     borderRadius: '4px'
//                                 }}
//                             >
//                                 {w.title} ({w.id})
//                                 {w.id === activeWorkspaceId && <strong> (ACTIF)</strong>}
//                             </li>
//                         ))}
//                     </ul>
//                 </section>
//             </main>
//         </div>
//     );
// };

// const Dashboard: React.FC = () => {
//     return (
//         <ProtectedRoute>
//             <DashboardContent />
//         </ProtectedRoute>
//     );
// };

// export default Dashboard;

import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ProtectedRoute from "../components/ProtectedRoute";
import { Link } from "react-router-dom"; 
// Assurez-vous d'importer les icônes nécessaires
import { X, Save } from 'lucide-react'; 
import { useAuth } from "../hooks/useAuth";
import { useWorkspace } from "../context/WorkspaceContext"; 
import { logoutUser, createWorkspace, getUserWorkspaces } from "../firebase/firebaseService";


// --- Définition du style pour les raccourcis (QuickLinkStyle) ---
const QuickLinkStyle: React.CSSProperties = {
    background: "#e0c", 
    padding: 16, 
    minHeight: 120,
    textDecoration: 'none', 
    color: 'white',        
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    cursor: 'pointer',
};

// --- STYLES DE LA MODAL (Nouveau) ---
const ModalBackdropStyle: React.CSSProperties = { 
    position: 'fixed', 
    top: 0, 
    left: 0, 
    right: 0, 
    bottom: 0, 
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fond sombre semi-transparent
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 1000 
};
const ModalContentStyle: React.CSSProperties = { 
    backgroundColor: 'white', 
    padding: '30px', 
    borderRadius: '10px', 
    width: '400px', 
    maxWidth: '90%', 
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
    position: 'relative',
};
// -----------------------------------


const DashboardContent: React.FC = () => {
    const { user } = useAuth();
    const { selectWorkspace, activeWorkspaceId } = useWorkspace(); 
    
    const [workspaces, setWorkspaces] = useState<any[]>([]);

    // --- NOUVEAUX ÉTATS POUR LA MODAL ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newWorkspaceTitle, setNewWorkspaceTitle] = useState('');
    // ------------------------------------

    // --- NOUVELLE VARIABLE CALCULÉE ---
    // Trouvez le workspace actif pour afficher son TITRE
    const activeWorkspace = workspaces.find(w => w.id === activeWorkspaceId);
    // ----------------------------------


    // Fonction pour charger les Workspaces (mis à jour pour inclure la sélection par défaut)
    const fetchWorkspaces = async (uid: string) => {
        try {
            const ws = await getUserWorkspaces(uid);
            setWorkspaces(ws);
            
            // Si c'est la première fois qu'on charge, et qu'il y a des workspaces, 
            // on sélectionne le premier par défaut.
            if (ws.length > 0 && !activeWorkspaceId) {
                selectWorkspace(ws[0].id);
            }
            
        } catch (error) {
            console.error("Erreur lors du chargement des workspaces:", error);
        }
    };

    // Chargement des workspaces
    useEffect(() => {
        if (user?.uid) {
            fetchWorkspaces(user.uid);
        }
    }, [user, activeWorkspaceId]); 

    // Fonction de sélection de l'espace de travail (au clic sur le <li>)
    const handleWorkspaceClick = (workspaceId: string) => {
        selectWorkspace(workspaceId);
    };
    
    async function handleLogout() {
        await logoutUser();
    }

    // --- MISE À JOUR : Ouvre la Modal au lieu de prompt() ---
    const startCreateWorkspace = () => {
        setIsModalOpen(true);
    };

    // --- MISE À JOUR : Logique de création exécutée par la Modal ---
    async function handleConfirmCreateWorkspace() {
        if (!user || !newWorkspaceTitle.trim()) return;
        
        try {
            // 1. Création dans Firebase
            const createdId = await createWorkspace(user.uid, newWorkspaceTitle.trim()); 
            console.log("Workspace créé avec l'ID:", createdId);
            
            // 2. Recharger la liste
            await fetchWorkspaces(user.uid); 
            
            // 3. Sélectionner le nouveau workspace créé
            selectWorkspace(createdId); 
            
            // 4. Nettoyage de l'état
            setNewWorkspaceTitle('');
            setIsModalOpen(false);
        } catch (error) {
            console.error("Erreur de création:", error);
            alert("Erreur lors de la création du workspace."); 
        }
    }


    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar onSelect={(k) => {
                if (k === "createWorkspace") startCreateWorkspace(); // Nouvelle fonction pour ouvrir la Modal
            }} onLogout={handleLogout} />

            <main style={{ flex: 1, padding: 24 }}>
                <div style={{ marginBottom: 12 }}>
                    <input placeholder="rechercher" style={{ padding: 8, minWidth: 300 }} />
                </div>

                <h2>WELCOME, {user?.email}</h2>
                
                {/* --- MODIFICATION CLÉ : Afficher le titre du Workspace ACTIF --- */}
                {activeWorkspace && (
                    <p style={{ color: 'blue', fontWeight: 'bold' }}>
                        Espace de travail ACTIF : {activeWorkspace.title} 
                    </p>
                )}


                <section>
                    
                    {/* --- Raccourcis cliquables (Kanban, Notes, etc.) --- */}
                    <div style={{ 
                        display: "grid", 
                        gridTemplateColumns: "1fr 1fr", 
                        gap: 20, 
                        marginTop: 20 
                    }}>
                        
                        <Link to="/kanban" style={QuickLinkStyle}>
                            <strong>🎯 Kanban</strong>
                            <p style={{ margin: 0, fontSize: '14px' }}>Créer et suivre tes activités.</p>
                        </Link>
                        
                        <Link to="/notes" style={QuickLinkStyle}>
                            <strong>📝 Notes</strong>
                            <p style={{ margin: 0, fontSize: '14px' }}>Rédiger des notes et des mémos.</p>
                        </Link>
                        
                        <Link to="/members" style={QuickLinkStyle}>
                            <strong>👥 Membres Connectés</strong>
                            <p style={{ margin: 0, fontSize: '14px' }}>Voir qui travaille avec toi.</p>
                        </Link>
                        
                        <Link to="/notifications" style={QuickLinkStyle}>
                            <strong>🔔 Notification</strong>
                            <p style={{ margin: 0, fontSize: '14px' }}>Consulter les dernières alertes.</p>
                        </Link>
                    </div>
        
                    {/* --- Liste des Workspaces (Affiche le titre uniquement) --- */}
                    <h3 style={{ marginTop: '40px' }}>Workspaces</h3>
                    <ul>
                        {workspaces.map(w => (
                            <li 
                                key={w.id}
                                onClick={() => handleWorkspaceClick(w.id)}
                                style={{ 
                                    cursor: 'pointer', 
                                    marginBottom: 5, 
                                    padding: 8, 
                                    border: `1px solid ${w.id === activeWorkspaceId ? '#3b82f6' : '#ccc'}`,
                                    backgroundColor: w.id === activeWorkspaceId ? '#eff6ff' : 'white', // Couleur de fond plus douce
                                    borderRadius: '4px',
                                    fontWeight: w.id === activeWorkspaceId ? 'bold' : 'normal'
                                }}
                            >
                                {w.title}
                                {w.id === activeWorkspaceId && <span style={{ color: '#3b82f6' }}> (ACTIF)</span>}
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            {/* --- NOUVEAU : Composant Modal de Création --- */}
            {isModalOpen && (
                <div style={ModalBackdropStyle}>
                    <div style={ModalContentStyle}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            <h3>Créer un nouvel espace de travail</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                                <X size={20} />
                            </button>
                        </div>
                        
                        <input
                            type="text"
                            placeholder="Nom du projet"
                            value={newWorkspaceTitle}
                            onChange={(e) => setNewWorkspaceTitle(e.target.value)}
                            style={{ 
                                padding: '10px', 
                                width: '95%', 
                                marginBottom: '20px', 
                                borderRadius: '4px', 
                                border: '1px solid #ccc' 
                            }}
                            autoFocus // Focus automatique sur l'input
                            onKeyDown={(e) => { // Permet de valider avec Entrée
                                if (e.key === 'Enter' && newWorkspaceTitle.trim()) handleConfirmCreateWorkspace();
                            }}
                        />

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                            <button 
                                onClick={() => setIsModalOpen(false)} 
                                style={{ padding: '8px 15px', background: '#ccc', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            >
                                Annuler
                            </button>
                            <button 
                                onClick={handleConfirmCreateWorkspace} 
                                disabled={!newWorkspaceTitle.trim()} // Désactivé si le titre est vide
                                style={{ 
                                    padding: '8px 15px', 
                                    background: newWorkspaceTitle.trim() ? '#10b981' : '#a7f3d0', // Couleur différente si désactivé
                                    color: 'white', 
                                    border: 'none', 
                                    borderRadius: '4px', 
                                    cursor: newWorkspaceTitle.trim() ? 'pointer' : 'not-allowed'
                                }}
                            >
                                <Save size={16} style={{ marginRight: '5px' }} /> Créer
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* ----------------------------------- */}
        </div>
    );
};

const Dashboard: React.FC = () => {
    return (
        <ProtectedRoute>
            <DashboardContent />
        </ProtectedRoute>
    );
};

export default Dashboard;
