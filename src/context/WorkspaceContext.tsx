// import React, { createContext, useContext, useState, ReactNode } from 'react';

// // --- Définition des types ---
// interface WorkspaceContextType {
//     // ID de l'espace de travail actuellement sélectionné
//     activeWorkspaceId: string | null;
    
//     // Fonction pour changer l'espace de travail actif
//     selectWorkspace: (id: string | null) => void; 
// }

// // Création du Contexte avec des valeurs par défaut null
// const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

// // --- Fournisseur du Contexte (Provider) ---
// export const WorkspaceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
//     // L'état stocke l'ID actif
//     const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);

//     const selectWorkspace = (id: string | null) => {
//         setActiveWorkspaceId(id);
//         console.log("Workspace sélectionné:", id); 
//     };

//     return (
//         <WorkspaceContext.Provider value={{ activeWorkspaceId, selectWorkspace }}>
//             {children}
//         </WorkspaceContext.Provider>
//     );
// };

// // --- Hook personnalisé pour une utilisation facile ---
// // CET EXPORT EST CRITIQUE ET DOIT ÊTRE EXACTEMENT 'useWorkspace'
// export const useWorkspace = () => {
//     const context = useContext(WorkspaceContext);
//     if (context === undefined) {
//         throw new Error('useWorkspace doit être utilisé à l\'intérieur d\'un WorkspaceProvider');
//     }
//     return context;
// };


// context/WorkspaceContext.tsx (MODIFIÉ)
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth'; // <--- ASSUREZ-VOUS D'AVOIR UN CONTEXTE D'AUTHENTIFICATION
import { 
    createWorkspace, 
    fetchUserWorkspaces, 
    type WorkspaceData 
} from '../services/workspaceService'; // <--- Le service créé à l'étape 2

// --- Définition des types ---
interface WorkspaceContextType {
    activeWorkspaceId: string | null;
    workspaces: WorkspaceData[]; // Nouvelle liste d'espaces de travail
    selectWorkspace: (id: string | null) => void; 
    addWorkspace: (name: string) => Promise<void>; // Nouvelle fonction d'ajout
    isLoadingWorkspaces: boolean; // État de chargement
}

// Création du Contexte
const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

// --- Fournisseur du Contexte (Provider) ---
export const WorkspaceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user } = useAuth(); // Récupère l'utilisateur connecté
    const userId = user?.uid; // L'ID de l'utilisateur
    
    const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
    const [workspaces, setWorkspaces] = useState<WorkspaceData[]>([]);
    const [isLoadingWorkspaces, setIsLoadingWorkspaces] = useState(true);

    // ********** LOGIQUE DE CHARGEMENT PERSISTANT DES WORKSPACES **********
    useEffect(() => {
        if (!userId) {
            setWorkspaces([]);
            setIsLoadingWorkspaces(false);
            return;
        }

        const loadWorkspaces = async () => {
            setIsLoadingWorkspaces(true);
            try {
                // 1. LIRE DE FIREBASE
                const fetchedWorkspaces = await fetchUserWorkspaces(userId);
                setWorkspaces(fetchedWorkspaces);
                

                // Tente de réactiver le dernier workspace sélectionné
                if (fetchedWorkspaces.length > 0 && !activeWorkspaceId) {
                  console.log("Workspaces chargés:", fetchedWorkspaces);  
                    setActiveWorkspaceId(fetchedWorkspaces[0].id || null);
                }
            } catch (error) {
                console.error("Erreur de chargement des workspaces:", error);
            } finally {
                setIsLoadingWorkspaces(false);
            }
        };

        loadWorkspaces();
        // Le useEffect s'exécute lorsque l'ID de l'utilisateur change
    }, [userId]); 


    // ********** LOGIQUE DE CRÉATION DE WORKSPACE (ÉCRITURE DANS FIREBASE) **********
    const addWorkspace = async (name: string) => {
        if (!userId) return;

        try {
            // 2. ÉCRIRE DANS FIREBASE
            const newId = await createWorkspace(name, userId);
            
            const newWorkspace: WorkspaceData = {
                id: newId,
                name: name,
                ownerId: userId,
                createdAt: new Date(),
            };

            // Met à jour l'état local APRES la sauvegarde réussie
            setWorkspaces(prev => [newWorkspace, ...prev]);
            setActiveWorkspaceId(newId); // Sélectionne le nouveau workspace
        } catch (error) {
            alert("Impossible d'enregistrer l'espace de travail.");
        }
    };

    const selectWorkspace = (id: string | null) => {
        setActiveWorkspaceId(id);
    };

    return (
        <WorkspaceContext.Provider 
            value={{ activeWorkspaceId, workspaces, selectWorkspace, addWorkspace, isLoadingWorkspaces }}
        >
            {children}
        </WorkspaceContext.Provider>
    );
};

// --- Hook personnalisé inchangé ---
export const useWorkspace = () => {
    const context = useContext(WorkspaceContext);
    if (context === undefined) {
        throw new Error('useWorkspace doit être utilisé à l\'intérieur d\'un WorkspaceProvider');
    }
    return context;
};