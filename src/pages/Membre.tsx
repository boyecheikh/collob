

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/Sidebar'; // 🚨 Ajout : Pour la mise en page
// ... autres imports (inchangés)
import { auth, type Member } from "../firebase/firebaseService"; 
import { 
    updateMemberPresence, 
    getMembersRealtime,
    logoutUser // 🚨 Ajout : Pour gérer la déconnexion via la Sidebar
} from "../firebase/firebaseService"; 

// ... (fonctions utilitaires et styles inchangés)

const generateUsername = (uid: string): string => {
    return "Utilisateur-" + uid.substring(0, 6);
};



// Composant de Contenu des Membres (Ancien 'Membre')
const MembersContent: React.FC = () => { 
    const [members, setMembers] = useState<Member[]>([]);
    const [userId, setUserId] = useState<string | null>(null);
    const [userName, setUserName] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isAuthReady, setIsAuthReady] = useState<boolean>(false);

    // --- 1. Gestion de l'Authentification et Initialisation de l'UID (inchangé) ---
    useEffect(() => {
        const unsubscribeAuth = auth.onAuthStateChanged((user) => {
            if (user) {
                const currentId = user.uid;
                setUserId(currentId);
                setUserName(generateUsername(currentId));
            } else {
                const tempId = window.crypto.randomUUID();
                setUserId(tempId);
                setUserName(generateUsername(tempId));
            }
            setIsAuthReady(true);
            setIsLoading(false);
        });

        return () => unsubscribeAuth();
    }, []);

    // --- 2. Fonction de Mise à Jour de la Présence (inchangé) ---
    const updatePresence = useCallback(async (online: boolean) => {
        if (!userId || !userName) return;

        try {
            await updateMemberPresence(userId, userName, online);
        } catch (error) {
            console.error("Erreur lors de la mise à jour de la présence:", error);
        }
    }, [userId, userName]);


    // --- 3. Définir la Présence Initiale et le Maintien (inchangé) ---
    useEffect(() => {
        if (!isAuthReady || !userId || !userName) return;

        updatePresence(true);

        const intervalId = setInterval(() => {
            updatePresence(true); 
        }, 15000); 

        const handleUnload = () => {
             updateMemberPresence(userId, userName, false);
        };
        window.addEventListener('beforeunload', handleUnload);

        return () => {
            clearInterval(intervalId);
            window.removeEventListener('beforeunload', handleUnload);
            handleUnload(); 
        };
    }, [isAuthReady, userId, userName, updatePresence]);


    // --- 4. Écoute des Membres en Temps Réel (inchangé) ---
    useEffect(() => {
        if (!isAuthReady) return;
        
        const unsubscribe = getMembersRealtime(currentWorkspaceId, (fetchedMembers) => {
            const currentTime = new Date().getTime();
            
            const processedMembers: Member[] = fetchedMembers.map(data => {
                const lastSeenTime = new Date(data.lastSeen).getTime();
                const isTrulyOnline = (currentTime - lastSeenTime) < 30000; 

                return {
                    ...data,
                    isOnline: isTrulyOnline,
                    isSelf: data.uid === userId,
                };
            });

            processedMembers.sort((a, b) => {
                if (a.isSelf && !b.isSelf) return -1;
                if (!a.isSelf && b.isSelf) return 1;
                if (a.isOnline && !b.isOnline) return -1;
                if (!a.isOnline && b.isOnline) return 1;
                return a.name.localeCompare(b.name);
            });

            setMembers(processedMembers);
        });

        return () => unsubscribe();
    }, [isAuthReady, userId]);

    // Fonction utilitaire pour le formatage de la date (inchangé)
    const formatLastSeen = (isoString: string): string => {
        try {
            const date = new Date(isoString);
            return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        } catch {
            return "Inconnu";
        }
    };

    if (isLoading) {
        // ... (Rendu du chargement inchangé)
        return (
            <div className="flex justify-center items-center h-screen bg-gray-50">
                {/* ... (Contenu du chargement) ... */}
            </div>
        );
    }

    // Rendu du contenu de la liste des membres (style ajusté pour s'intégrer dans la mise en page)
    return (
        <div className="w-full h-full p-4"> {/* Conteneur interne pour le contenu */}
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white text-center rounded-t-xl">
                    <h1 className="text-3xl font-bold tracking-wider">
                        👥 Membres Connectés
                    </h1>
                    <p className="text-blue-200 mt-1 text-sm">
                        Synchronisation en temps réel : {members.filter(m => m.isOnline).length} en ligne.
                    </p>
                </div>

                {/* Conteneur de la liste */}
{/*                 <div className="p-4 md:p-6 space-y-3">
                    {members.length === 0 ? (
                        // ... (Rendu pas de membres) ...
                    ) : (
                        members.map(member => (
                            <div 
                                key={member.id} 
                                className={`flex items-center justify-between p-3.5 rounded-xl transition duration-200 ease-in-out border ${member.isSelf ? 'bg-blue-50 border-blue-400 shadow-lg' : 'bg-gray-50 hover:bg-gray-100 border-gray-200'}`}
                            >
                                <div className="flex items-center min-w-0">
                                    {StatusDot(member.isOnline)}
                                    <span className={`font-semibold text-base ${member.isSelf ? 'text-blue-700' : 'text-gray-800'} truncate`}>
                                        {member.name} 
                                        {member.isSelf && <span className="ml-2 text-xs font-bold text-white bg-blue-500 px-2 py-0.5 rounded-full shadow-md">VOUS</span>}
                                    </span>
                                </div>

                                <span className={`text-xs font-medium text-right ml-4 flex-shrink-0 ${member.isOnline ? 'text-green-600' : 'text-gray-500'}`}>
                                    {member.isOnline ? (
                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">ACTIF</span>
                                    ) : (
                                        `Vu à ${formatLastSeen(member.lastSeen)}`
                                    )}
                                </span>
                            </div>
                        ))
                    )}
                </div> */}
                
                <div className="p-4 bg-gray-100 text-center text-xs text-gray-500 border-t border-gray-200">
                    <p>Votre ID de session: <span className="font-mono text-gray-700 break-all text-sm">{userId || 'Chargement...'}</span></p>
                </div>
            </div>
        </div>
    );
};


// Composant de Page Membre (Exporté)
const Membre: React.FC = () => {
    
    // Fonction de déconnexion pour la Sidebar
    async function handleLogout() {
        await logoutUser();
    }
    
    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* 🚨 Sidebar ajoutée ici */}
            <Sidebar onSelect={(k) => {
                // Logique pour la création de workspace si elle est nécessaire ici, 
                // sinon vous pouvez la retirer si la Sidebar n'offre que la navigation.
            }} onLogout={handleLogout} />

            <main style={{ flex: 1, padding: 0, backgroundColor: '#f3f4f6' }}>
                <MembersContent />
            </main>
        </div>
    );
};

export default Membre;


