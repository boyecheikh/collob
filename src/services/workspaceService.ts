// services/workspaceService.ts
import { db } from '../firebase/config'; // Assurez-vous que le chemin est correct
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';

export interface WorkspaceData {
    id?: string; // Optionnel car Firestore le crée
    name: string;
    ownerId: string; // Pour lier l'espace de travail à l'utilisateur actuel
    createdAt: Date;
}

// Référence à la collection 'workspaces'
const workspaceCollection = collection(db, 'workspaces');

// Fonction pour ajouter un nouvel espace de travail
export const createWorkspace = async (name: string, ownerId: string): Promise<string> => {
    try {
        const newWorkspace: Omit<WorkspaceData, 'id'> = {
            name: name,
            ownerId: ownerId,
            createdAt: new Date(),
        };

        // Utilise addDoc pour créer un document et obtenir une référence
        const docRef = await addDoc(workspaceCollection, newWorkspace);
        
        return docRef.id; // Retourne l'ID généré par Firestore
    } catch (error) {
        console.error("Erreur lors de la création du workspace: ", error);
        throw new Error("Échec de la création du workspace.");
    }
};

// Fonction pour lire tous les espaces de travail d'un utilisateur
export const fetchUserWorkspaces = async (ownerId: string): Promise<WorkspaceData[]> => {
    try {
        // Crée une requête pour filtrer par ownerId
        const q = query(workspaceCollection, where("ownerId", "==", ownerId));
        
        const querySnapshot = await getDocs(q);
        
        const workspaces: WorkspaceData[] = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as WorkspaceData)); // Utilisation d'un cast pour TypeScript
        
        return workspaces;
    } catch (error) {
        console.error("Erreur lors de la récupération des workspaces: ", error);
        return [];
    }
};