// import React from 'react';
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useWorkspace } from '../context/WorkspaceContext';
// import Sidebar from '../components/Sidebar'; 

// // Le composant principal de la page Notes
// const NotesContent: React.FC = () => {
//     // Récupération de l'ID de l'espace de travail actif
//     const { activeWorkspaceId } = useWorkspace();

//     // Gestion d'une déconnexion simulée (à implémenter correctement plus tard si besoin)
//     const handleLogout = () => {
//         console.log("Déconnexion depuis la page Notes.");
//         // Devra appeler la fonction de déconnexion de useAuth
//     };
    
//     // Fonction vide pour le placeholder de Sidebar
//     const handleSidebarSelect = (key: string) => {
//         console.log(`Sidebar item selected: ${key}`);
//     };

//     if (!activeWorkspaceId) {
//         return (
//             <div style={{ padding: 20, textAlign: 'center' }}>
//                 <h2>Aucun espace de travail sélectionné</h2>
//                 <p>Veuillez sélectionner un espace de travail dans le Tableau de Bord pour accéder à vos notes.</p>
//             </div>
//         );
//     }

//     return (
//         <div style={{ display: "flex", minHeight: "100vh" }}>
//             {/* La Sidebar permet une navigation cohérente */}
//             <Sidebar onSelect={handleSidebarSelect} onLogout={handleLogout} /> 

//             <main style={{ flex: 1, padding: 24, backgroundColor: '#f5f5f5' }}>
//                 <h1 style={{ marginBottom: 20, color: '#333' }}>
//                     📝 Notes pour Workspace : {activeWorkspaceId}
//                 </h1>
                
//                 <div style={{ 
//                     padding: 30, 
//                     backgroundColor: 'white', 
//                     borderRadius: 10, 
//                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
//                 }}>
//                     <p style={{ fontSize: '1.1em', color: '#555' }}>
//                         Ceci est la page des notes. Le contenu de la prise de notes en temps réel 
//                         sera implémenté ici en utilisant l'ID : <strong>{activeWorkspaceId}</strong>.
//                     </p>
//                     {/* Placeholder pour le futur éditeur de notes */}
//                     <div style={{ 
//                         marginTop: 20, 
//                         minHeight: 200, 
//                         border: '1px dashed #ccc', 
//                         padding: 15, 
//                         borderRadius: 5,
//                         backgroundColor: '#fafafa'
//                     }}>
//                         {/* Futures fonctionnalités d'édition ici */}
//                         <p style={{ color: '#aaa', textAlign: 'center' }}>Zone d'édition des notes...</p>
//                     </div>
//                 </div>
//             </main>
//         </div>
//     );
// };


// const Notes: React.FC = () => {
//     return (
//         <ProtectedRoute>
//             <NotesContent />
//         </ProtectedRoute>
//     );
// };

// export default Notes;


// import React, { useState } from 'react'; // 🚨 Ajout de useState
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useWorkspace } from '../context/WorkspaceContext';
// import Sidebar from '../components/Sidebar'; 
// import { logoutUser } from '../firebase/firebaseService'; // 🚨 Assurez-vous d'importer la fonction de déconnexion si la Sidebar doit l'utiliser

// // Simuler la récupération du nom du Workspace (Doit être intégré à votre useWorkspace réel)
// // Si vous aviez la liste des workspaces quelque part, la logique serait de faire un .find()
// const getWorkspaceTitleById = (id: string) => {
//     // Ceci est une SIMULATION pour ne pas bloquer le front-end.
//     // EN PRODUCTION, vous devriez chercher le titre dans la liste de tous les workspaces chargés.
//     return `Projet Actif N°${id.substring(0, 8)}`; 
// };


// // Le composant principal de la page Notes
// const NotesContent: React.FC = () => {
//     // Récupération de l'ID de l'espace de travail actif
//     const { activeWorkspaceId } = useWorkspace();

//     // 🚨 NOUVEL ÉTAT : Pour stocker le contenu de la note
//     const [noteContent, setNoteContent] = useState('');
    
//     // 🚨 NOUVELLE VARIABLE : Pour afficher le nom du projet
//     const activeWorkspaceTitle = activeWorkspaceId 
//         ? getWorkspaceTitleById(activeWorkspaceId) 
//         : 'Non défini';

//     // Gestion de la déconnexion
//     const handleLogout = async () => {
//         console.log("Déconnexion depuis la page Notes.");
//         // Remplacez par l'appel réel à la déconnexion
//         // try { await logoutUser(); } catch (e) { console.error("Logout failed:", e); } 
//     };
//     
//     // Fonction vide pour le placeholder de Sidebar
//     const handleSidebarSelect = (key: string) => {
//         console.log(`Sidebar item selected: ${key}`);
//     };

//     if (!activeWorkspaceId) {
//         return (
//             <div style={{ padding: 20, textAlign: 'center', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
//                 <h2>Aucun espace de travail sélectionné</h2>
//                 <p>Veuillez sélectionner un espace de travail dans le Tableau de Bord pour accéder à vos notes.</p>
//             </div>
//         );
//     }

//     return (
//         <div style={{ display: "flex", minHeight: "100vh" }}>
//             <Sidebar onSelect={handleSidebarSelect} onLogout={handleLogout} /> 

//             <main style={{ flex: 1, padding: 24, backgroundColor: '#f5f5f5' }}>
//                 <h1 style={{ marginBottom: 20, color: '#333' }}>
//                     📝 Notes pour Workspace : <span style={{ color: '#007bff' }}>{activeWorkspaceTitle}</span>
//                 </h1>
//                 
//                 <div style={{ 
//                     padding: 30, 
//                     backgroundColor: 'white', 
//                     borderRadius: 10, 
//                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
//                 }}>
//                     <p style={{ fontSize: '1.1em', color: '#555', marginBottom: 20 }}>
//                         Prenez vos notes pour le projet **{activeWorkspaceTitle}**.
//                     </p>
//                     
//                     {/* 🚨 MODIFICATION CLÉ : Remplacement du div placeholder par un textarea */}
//                     <textarea
//                         value={noteContent}
//                         onChange={(e) => setNoteContent(e.target.value)}
//                         placeholder="Commencez à saisir vos notes ici..."
//                         style={{ 
//                             width: '100%',
//                             minHeight: 400, // Augmenter la hauteur pour un meilleur espace
//                             padding: 15,
//                             border: '1px solid #ddd',
//                             borderRadius: 5,
//                             fontSize: '1em',
//                             boxSizing: 'border-box',
//                             resize: 'vertical' // Permettre le redimensionnement vertical
//                         }}
//                     />

//                     {/* Ajoutez un bouton de sauvegarde pour le futur */}
//                     <div style={{ marginTop: 15, textAlign: 'right' }}>
//                         <button
//                             onClick={() => console.log("Sauvegarde de la note:", noteContent)}
//                             disabled={noteContent.trim().length === 0}
//                             style={{
//                                 padding: '10px 20px',
//                                 backgroundColor: '#10b981',
//                                 color: 'white',
//                                 border: 'none',
//                                 borderRadius: '5px',
//                                 cursor: noteContent.trim().length > 0 ? 'pointer' : 'not-allowed',
//                                 opacity: noteContent.trim().length > 0 ? 1 : 0.6
//                             }}
//                         >
//                             Sauvegarder la Note
//                         </button>
//                     </div>

//                 </div>
//             </main>
//         </div>
//     );
// };


// const Notes: React.FC = () => {
//     return (
//         <ProtectedRoute>
//             <NotesContent />
//         </ProtectedRoute>
//     );
// };

// export default Notes;

import React, { useState, useEffect } from 'react';
import ProtectedRoute from '../components/ProtectedRoute';
import { useWorkspace } from '../context/WorkspaceContext';
import Sidebar from '../components/Sidebar'; 
import { db } from '../firebase/firebaseService'; 
import { doc, getDoc, setDoc } from 'firebase/firestore';

const NotesContent: React.FC = () => {
    const { activeWorkspaceId } = useWorkspace();
    const [noteContent, setNoteContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Charger la note
    useEffect(() => {
        const fetchNote = async () => {
            if (!activeWorkspaceId) return;
            try {
                const docRef = doc(db, "notes", activeWorkspaceId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setNoteContent(docSnap.data().content);
                } else {
                    setNoteContent(''); 
                }
            } catch (error) {
                console.error("Erreur chargement:", error);
            }
        };
        fetchNote();
    }, [activeWorkspaceId]);

    // Sauvegarder la note
    const handleSave = async () => {
        if (!activeWorkspaceId) return;
        setIsSaving(true);

        try {
            const docRef = doc(db, "notes", activeWorkspaceId);
            await setDoc(docRef, {
                content: noteContent,
                updatedAt: new Date(),
                lastEditor: "Utilisateur" // Optionnel
            }, { merge: true });
            
            alert("✅ Note enregistrée !");
        } catch (error) {
            console.error("Erreur Firestore:", error);
            alert("❌ Erreur : Vérifiez vos règles Firestore ou votre connexion.");
        } finally {
            setIsSaving(false);
        }
    };

    if (!activeWorkspaceId) {
        return (
            <div style={{ display: 'flex', minHeight: '100vh' }}>
                <Sidebar onSelect={() => {}} onLogout={() => {}} />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <h2>Sélectionnez un Workspace pour écrire une note</h2>
                </div>
            </div>
        );
    }

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar onSelect={() => {}} onLogout={() => {}} /> 

            <main style={{ flex: 1, padding: 24, backgroundColor: '#f5f5f5' }}>
                <h1 style={{ marginBottom: 20 }}>📝 Notes du Projet</h1>
                
                <div style={{ padding: 30, backgroundColor: 'white', borderRadius: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                    <textarea
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        placeholder="Écrivez ici..."
                        style={{ 
                            width: '100%', minHeight: 400, padding: 15,
                            border: '1px solid #ddd', borderRadius: 5, fontSize: '1em'
                        }}
                    />

                    <div style={{ marginTop: 15, textAlign: 'right' }}>
                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            style={{
                                padding: '10px 25px',
                                backgroundColor: isSaving ? '#ccc' : '#10b981',
                                color: 'white', border: 'none', borderRadius: '5px',
                                cursor: isSaving ? 'not-allowed' : 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            {isSaving ? 'Enregistrement...' : 'Sauvegarder'}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

const Notes: React.FC = () => (
    <ProtectedRoute>
        <NotesContent />
    </ProtectedRoute>
);

export default Notes;