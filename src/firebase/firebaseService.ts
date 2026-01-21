


// // import { auth, db } from "./config";
// // import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
// // import { 
// //     doc, setDoc, collection, addDoc, query, where, getDocs, onSnapshot, updateDoc, deleteDoc,
// //     serverTimestamp, CollectionReference, Timestamp, orderBy 
// // } from "firebase/firestore";
// // import type { DocumentData } from "firebase/firestore";

// // // ====================================================================
// // // 1. DÉFINITIONS TYPESCRIPT (MISES À JOUR)
// // // ====================================================================

// // // Types de données de base
// // type KanbanStatus = 'todo' | 'inprogress' | 'done';

// // export interface BaseDocument extends DocumentData {
// //     id: string; // Document ID
// //     createdAt: Timestamp; // Date de création
// //     workspaceId: string;
// // }

// // export interface Note extends BaseDocument {
// //     title: string;
// //     content: string;
// // }

// // export interface KanbanTask extends BaseDocument {
// //     userId: string;
// //     title: string;
// //     description: string;
// //     status: KanbanStatus;
// //     color: string;
// // }

// // export interface Comment extends BaseDocument {
// //     userId: string;
// //     targetId: string; // ID de l'entité commentée
// //     userName: string;
// //     content: string;
// //}

// // export interface Workspace {
// //     id: string; // Document ID
// //     ownerId: string;
// //     title: string;
// //     createdAt: Timestamp;
// // }

// // // NOUVEAU TYPE DE DONNÉE : Notification
// // export interface Notification extends BaseDocument {
// //     type: 'mention' | 'attribution' | 'status_change' | 'general';
// //     message: string;
// //     authorId: string;
// //     authorName: string; 
// //     isRead: boolean;
// //     context?: { 
// //         targetUser?: string;
// //         oldStatus?: string;
// //         newStatus?: string;
// //         item?: string;
// //     }
// // }

// // // NOUVEAU TYPE DE DONNÉE : Member (pour la présence en ligne)
// // export type Member ={
// //     id: string; // Document ID (doit être l'UID de l'utilisateur)
// //     uid: string;
// //     name: string;
// //     isOnline: boolean;
// //     lastSeen: string; // Date ISO pour le suivi de la dernière activité
// //     isSelf:
// // }


// // // ====================================================================
// // // 2. CONFIGURATION GLOBALE & UTILITAIRES DE CHEMINS (MISES À JOUR)
// // // ====================================================================

// // // Global variable check for Canvas environment
// // declare const __app_id: string;
// // const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// // // Collections
// // const WORKSPACES_COLLECTION = 'workspaces'; // Publique
// // const KANBAN_COLLECTION = 'kanban_tasks'; // Publique
// // const COMMENTS_COLLECTION = 'comments'; // Publique
// // const NOTES_COLLECTION = 'notes'; // Privée
// // const NOTIFICATIONS_COLLECTION = 'notifications'; // Publique
// // const ONLINE_MEMBERS_COLLECTION = 'online_members'; // Publique NOUVELLE COLLECTION

// // /** * Collection publique (utilisée pour les données collaboratives)
// //  * Path: /artifacts/{appId}/public/data/{collectionName}
// //  */
// // const getPublicCollection = (collectionName: string): CollectionReference => {
// //     return collection(db, `artifacts/${appId}/public/data/${collectionName}`);
// // }

// // /** * Collection privée par utilisateur (utilisée pour les données personnelles : Notes)
// //  * Path: /artifacts/{appId}/users/{userId}/{collectionName}
// //  */
// // const getPrivateCollection = (userId: string, collectionName: string): CollectionReference => {
// //     return collection(db, `artifacts/${appId}/users/${userId}/${collectionName}`);
// // }

// // // ====================================================================
// // // 3. AUTHENTIFICATION
// // // ====================================================================

// // /** Enregistre un nouvel utilisateur avec email/mot de passe. */
// // export async function registerUser(email: string, password: string, displayName: string) {
// //     const feedback = await createUserWithEmailAndPassword(auth, email, password);
// //     return feedback?.user;
// // }

// // /** Connecte un utilisateur existant. */
// // export async function loginUser(email: string, password: string) {
// //     const { user } = await signInWithEmailAndPassword(auth, email, password);
// //     return user;
// // }

// // /** Déconnecte l'utilisateur courant. */
// // export async function logoutUser() {
// //     return signOut(auth);
// // }

// // // ====================================================================
// // // 4. CRUD GÉNÉRIQUE
// // // ====================================================================

// // /** Met à jour un document dans une collection spécifique. */
// // export const updateDocument = async (collectionRef: CollectionReference, docId: string, data: Partial<DocumentData>) => {
// //     const docRef = doc(collectionRef, docId);
// //     await updateDoc(docRef, data);
// // };

// // /** Supprime un document dans une collection spécifique. */
// // export const deleteDocument = async (collectionRef: CollectionReference, docId: string) => {
// //     await deleteDoc(doc(collectionRef, docId));
// // };


// // // ====================================================================
// // // 5. WORKSPACES (PUBLIC)
// // // ====================================================================

// // /** Crée un nouvel espace de travail. */
// // export async function createWorkspace(uid: string, title: string) {
// //     const docRef = await addDoc(getPublicCollection(WORKSPACES_COLLECTION), {
// //         ownerId: uid, 
// //         title,
// //         createdAt: serverTimestamp(), 
// //     });
// //     return docRef.id;
// // }

// // /** Récupère tous les espaces de travail de l'utilisateur. */
// // export async function getUserWorkspaces(uid: string): Promise<Workspace[]> {
// //     const q = query(getPublicCollection(WORKSPACES_COLLECTION), where("ownerId", "==", uid));
// //     const snap = await getDocs(q);
    
// //     return snap.docs.map(d => ({ 
// //         id: d.id, 
// //         ...d.data() as Omit<Workspace, 'id'>
// //     })) as Workspace[];
// // }


// // // ====================================================================
// // // 6. NOTES (PRIVÉES)
// // // ====================================================================

// // /** Crée une nouvelle note dans l'espace de travail spécifié. */
// // export const createNote = async (workspaceId: string, title: string, content: string) => { 
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Utilisateur non authentifié.");

// //     await addDoc(getPrivateCollection(user.uid, NOTES_COLLECTION), {
// //         workspaceId: workspaceId, 
// //         title: title,
// //         content: content,
// //         createdAt: serverTimestamp(),
// //     });
// // };

// // /** Récupère toutes les notes pour l'utilisateur ET l'espace de travail spécifiés. */
// // export const getNotes = (userId: string, workspaceId: string, callback: (notes: Note[]) => void) => { 
// //     const notesQuery = query(
// //         getPrivateCollection(userId, NOTES_COLLECTION),
// //         where('workspaceId', '==', workspaceId)
// //     );

// //     return onSnapshot(notesQuery, (snapshot) => {
// //         const notes = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Note, 'id'>
// //         }));
// //         callback(notes as Note[]);
// //     });
// // };

// // /** Supprime une note. */
// // export const deleteNote = async (noteId: string, userId: string) => {
// //     await deleteDocument(getPrivateCollection(userId, NOTES_COLLECTION), noteId);
// // };


// // // ====================================================================
// // // 7. KANBAN TASKS (PUBLIC)
// // // ====================================================================

// // /** Détermine la couleur de la carte en fonction du statut. */
// // const getTaskColor = (status: KanbanStatus): string => {
// //     switch (status) {
// //         case 'inprogress':
// //             return '#f97316'; // Orange
// //         case 'done':
// //             return '#10b981'; // Vert
// //         case 'todo':
// //         default:
// //             return '#ef4444'; // Rouge
// //     }
// // }

// // /** Crée une nouvelle tâche Kanban dans l'espace de travail spécifié. */
// // export const createKanbanTask = async (workspaceId: string, title: string, description: string) => { 
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Utilisateur non authentifié.");
    
// //     await addDoc(getPublicCollection(KANBAN_COLLECTION), {
// //         userId: user.uid,
// //         workspaceId: workspaceId, 
// //         title,
// //         description,
// //         status: 'todo' as KanbanStatus, 
// //         color: getTaskColor('todo'),
// //         createdAt: serverTimestamp(),
// //     });
// // };

// // /** Récupère toutes les tâches Kanban pour l'espace de travail spécifié. */
// // export const getKanbanTasks = (workspaceId: string, callback: (tasks: KanbanTask[]) => void) => { 
// //     const tasksQuery = query(
// //         getPublicCollection(KANBAN_COLLECTION),
// //         where('workspaceId', '==', workspaceId)
// //     );

// //     return onSnapshot(tasksQuery, (snapshot) => {
// //         const tasks = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<KanbanTask, 'id'>
// //         }));
// //         callback(tasks as KanbanTask[]);
// //     });
// // };

// // /** Met à jour le statut d'une tâche Kanban et sa couleur associée. */
// // export const updateKanbanTaskStatus = async (taskId: string, newStatus: KanbanStatus) => {
// //     await updateDocument(getPublicCollection(KANBAN_COLLECTION), taskId, {
// //         status: newStatus,
// //         color: getTaskColor(newStatus)
// //     });
// // };

// // /** Supprime une tâche Kanban. */
// // export const deleteKanbanTask = async (taskId: string) => {
// //     await deleteDocument(getPublicCollection(KANBAN_COLLECTION), taskId);
// // };


// // // ====================================================================
// // // 8. COMMENTAIRES (PUBLIC)
// // // ====================================================================

// // /** Crée un nouveau commentaire pour une cible spécifique. */
// // export const createComment = async (workspaceId: string, targetId: string, content: string, userName: string) => { 
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Utilisateur non authentifié.");

// //     await addDoc(getPublicCollection(COMMENTS_COLLECTION), {
// //         userId: user.uid,
// //         workspaceId: workspaceId, 
// //         targetId: targetId, 
// //         userName: userName, 
// //         content: content,
// //         createdAt: serverTimestamp(),
// //     });
// // };

// // /** Récupère les commentaires pour une entité spécifique DANS L'ESPACE DE TRAVAIL SPÉCIFIÉ. */
// // export const getComments = (targetId: string, workspaceId: string, callback: (comments: Comment[]) => void) => { 
// //     const commentsQuery = query(
// //         getPublicCollection(COMMENTS_COLLECTION),
// //         where('targetId', '==', targetId),
// //         where('workspaceId', '==', workspaceId)
// //     );

// //     return onSnapshot(commentsQuery, (snapshot) => {
// //         const comments = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Comment, 'id'>
// //         }));
// //         callback(comments as Comment[]);
// //     });
// // };

// // /** Supprime un commentaire. */
// // export const deleteComment = async (commentId: string) => {
// //     await deleteDocument(getPublicCollection(COMMENTS_COLLECTION), commentId);
// // };


// // // ====================================================================
// // // 9. NOTIFICATIONS (PUBLIC)
// // // ====================================================================

// // /** * Crée une nouvelle notification. */
// // export const createNotification = async (
// //     type: Notification['type'], 
// //     message: string, 
// //     authorId: string, 
// //     authorName: string, 
// //     context: Notification['context'] = {}
// // ) => {
// //     const notificationData = {
// //         type: type,
// //         message: message,
// //         createdAt: serverTimestamp(),
// //         authorId: authorId,
// //         authorName: authorName,
// //         isRead: false,
// //         context: context,
// //     };

// //     try {
// //         await addDoc(getPublicCollection(NOTIFICATIONS_COLLECTION), notificationData);
// //     } catch (error) {
// //         console.error("Erreur lors de l'ajout de la notification:", error);
// //         throw error;
// //     }
// // };

// // /** * Écoute en temps réel toutes les notifications. */
// // export const getNotificationsRealtime = (callback: (notifications: Notification[]) => void) => { 
    
// //     const notificationsQuery = query(
// //         getPublicCollection(NOTIFICATIONS_COLLECTION),
// //         orderBy('createdAt', 'desc') 
// //     ); 

// //     return onSnapshot(notificationsQuery, (snapshot) => {
// //         const notifications = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Notification, 'id'>
// //         }));
// //         callback(notifications as Notification[]);
// //     });
// // };

// // /** Met à jour le statut de lecture d'une notification. */
// // export const updateNotificationStatus = async (notificationId: string, isRead: boolean) => {
// //     await updateDocument(getPublicCollection(NOTIFICATIONS_COLLECTION), notificationId, {
// //         isRead: isRead,
// //     });
// // };


// // // ====================================================================
// // // 10. PRÉSENCE UTILISATEUR (PUBLIC)
// // // ====================================================================

// // /** Met à jour le statut de présence d'un utilisateur (appelée par Membre.tsx). */
// // export const updateMemberPresence = async (userId: string, userName: string, isOnline: boolean) => {
// //     const nowISO = new Date().toISOString(); 
    
// //     const presenceData = {
// //         uid: userId,
// //         name: userName,
// //         isOnline: isOnline,
// //         lastSeen: nowISO,
// //     };

// //     try {
// //         // Utilise setDoc sur un document ID fixe (l'UID)
// //         await setDoc(doc(getPublicCollection(ONLINE_MEMBERS_COLLECTION), userId), presenceData, { merge: true });
// //     } catch (error) {
// //         console.error("Erreur lors de la mise à jour de la présence:", error);
// //         throw error;
// //     }
// // };

// // /** * Écoute en temps réel tous les membres de la collection de présence. */
// // export const getMembersRealtime = (callback: (members: Member[]) => void) => { 
    
// //     const membersQuery = query(
// //         getPublicCollection(ONLINE_MEMBERS_COLLECTION)
// //     ); 

// //     return onSnapshot(membersQuery, (snapshot) => {
// //         const members = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Member, 'id'>
// //         }));
// //         callback(members as Member[]);
// //     }, (error) => {
// //         console.error("Erreur de l'écouteur des membres:", error);
// //     });
// // };


// // export { auth };

// // import { auth, db } from "./config"; // Assurez-vous que './config' exporte 'auth' et 'db'
// // import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
// // import { 
// //     doc, setDoc, collection, addDoc, query, where, getDocs, onSnapshot, updateDoc, deleteDoc,
// //     serverTimestamp, CollectionReference, Timestamp, orderBy 
// // } from "firebase/firestore";
// // import type { DocumentData } from "firebase/firestore";

// // // ====================================================================
// // // 1. DÉFINITIONS TYPESCRIPT
// // // ====================================================================

// // // Types de données de base
// // type KanbanStatus = 'todo' | 'inprogress' | 'done';

// // export interface BaseDocument extends DocumentData {
// //     id: string; // Document ID (réellement doc.id)
// //     createdAt: Timestamp | null; // Peut être null si serverTimestamp() est utilisé
// //     workspaceId: string;
// // }

// // export interface Note extends BaseDocument {
// //     title: string;
// //     content: string;
// // }

// // export interface KanbanTask extends BaseDocument {
// //     userId: string;
// //     title: string;
// //     description: string;
// //     status: KanbanStatus;
// //     color: string;
// // }

// // // 🚨 INTERFACE COMMENTAIRE MISE À JOUR (fusion des deux définitions)
// // export interface Comment extends BaseDocument {
// //     userId: string;
// //     targetId: string; // ID de l'entité commentée
// //     userName: string;
    
// //     // Support du contenu riche
// //     content_raw: string;         // Contenu brut envoyé par l'utilisateur
// //     content_html: string;        // Contenu parsé pour l'affichage (avec liens de mentions)
// //     mentions: string[];          // Liste des User IDs mentionnés
// // }

// // export interface Workspace {
// //     id: string; // Document ID
// //     ownerId: string;
// //     title: string;
// //     createdAt: Timestamp | null;
// // }

// // export interface Notification extends BaseDocument {
// //     type: 'mention' | 'attribution' | 'status_change' | 'general';
// //     message: string;
// //     authorId: string;
// //     authorName: string; 
// //     isRead: boolean;
// //     context?: { 
// //         targetUser?: string;
// //         oldStatus?: string;
// //         newStatus?: string;
// //         item?: string;
// //     }
// // }

// // // 🟢 INTERFACE MEMBER CORRIGÉE (syntaxe 'interface' utilisée)
// // export interface Member {
// //     id: string; // Document ID (sera l'UID de l'utilisateur)
// //     uid: string;
// //     name: string;
// //     isOnline: boolean;
// //     lastSeen: string; // Date ISO pour le suivi de la dernière activité
// //     isSelf?: boolean; // Optionnel, pour usage dans le composant seulement
// // }


// // // ====================================================================
// // // 2. CONFIGURATION GLOBALE & UTILITAIRES DE CHEMINS
// // // ====================================================================

// // // Global variable check for Canvas environment
// // declare const __app_id: string;
// // const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// // // Collections
// // const WORKSPACES_COLLECTION = 'workspaces'; 
// // const KANBAN_COLLECTION = 'kanban_tasks'; 
// // const COMMENTS_COLLECTION = 'comments'; 
// // const NOTES_COLLECTION = 'notes'; 
// // const NOTIFICATIONS_COLLECTION = 'notifications'; 
// // const ONLINE_MEMBERS_COLLECTION = 'online_members'; // Nouvelle collection

// // /** * Collection publique (utilisée pour les données collaboratives) */
// // const getPublicCollection = (collectionName: string): CollectionReference => {
// //     // return collection(db, `artifacts/${appId}/public/data/${collectionName}`);
// //     return collection(db, `${collectionName}`);
// // }

// // /** * Collection privée par utilisateur (utilisée pour les données personnelles : Notes) */
// // const getPrivateCollection = (userId: string, collectionName: string): CollectionReference => {
// //     return collection(db, `${collectionName}`);

// // }

// // // ====================================================================
// // // 3. AUTHENTIFICATION
// // // ====================================================================

// // /** Enregistre un nouvel utilisateur. */
// // export async function registerUser(email: string, password: string, displayName: string) {
// //     const feedback = await createUserWithEmailAndPassword(auth, email, password);
// //     return feedback?.user;
// // }

// // /** Connecte un utilisateur existant. */
// // export async function loginUser(email: string, password: string) {
// //     const { user } = await signInWithEmailAndPassword(auth, email, password);
// //     return user;
// // }

// // /** Déconnecte l'utilisateur courant. */
// // export async function logoutUser() {
// //     return signOut(auth);
// // }

// // // ====================================================================
// // // 4. CRUD GÉNÉRIQUE
// // // ====================================================================

// // /** Met à jour un document dans une collection spécifique. */
// // export const updateDocument = async (collectionRef: CollectionReference, docId: string, data: Partial<DocumentData>) => {
// //     const docRef = doc(collectionRef, docId);
// //     await updateDoc(docRef, data);
// // };

// // /** Supprime un document dans une collection spécifique. */
// // export const deleteDocument = async (collectionRef: CollectionReference, docId: string) => {
// //     await deleteDoc(doc(collectionRef, docId));
// // };


// // // ====================================================================
// // // 5. WORKSPACES (PUBLIC)
// // // ====================================================================

// // /** Crée un nouvel espace de travail. */
// // export async function createWorkspace(uid: string, title: string) {
// //     const docRef = await addDoc(getPublicCollection(WORKSPACES_COLLECTION), {
// //         ownerId: uid, 
// //         title,
// //         createdAt: serverTimestamp(), 
// //     });
// //     return docRef.id;
// // }

// // /** Récupère tous les espaces de travail de l'utilisateur. */
// // export async function getUserWorkspaces(uid: string): Promise<Workspace[]> {
// //     const q = query(getPublicCollection(WORKSPACES_COLLECTION), where("ownerId", "==", uid));
// //     const snap = await getDocs(q);
// //     console.log("Snapshot des workspaces:", q);
    
// //     return snap.docs.map(d => ({ 
// //         id: d.id, 
// //         ...d.data() as Omit<Workspace, 'id'>
// //     })) as Workspace[];
// // }


// // // ====================================================================
// // // 6. NOTES (PRIVÉES)
// // // ====================================================================

// // /** Crée une nouvelle note dans l'espace de travail spécifié. */
// // export const createNote = async (workspaceId: string, title: string, content: string) => { 
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Utilisateur non authentifié.");

// //     await addDoc(getPrivateCollection(user.uid, NOTES_COLLECTION), {
// //         workspaceId: workspaceId, 
// //         title: title,
// //         content: content,
// //         createdAt: serverTimestamp(),
// //     });
// // };

// // /** Récupère toutes les notes pour l'utilisateur ET l'espace de travail spécifiés. */
// // export const getNotes = (userId: string, workspaceId: string, callback: (notes: Note[]) => void) => { 
// //     const notesQuery = query(
// //         getPrivateCollection(userId, NOTES_COLLECTION),
// //         where('workspaceId', '==', workspaceId)
// //     );

// //     return onSnapshot(notesQuery, (snapshot) => {
// //         const notes = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Note, 'id'>
// //         }));
// //         callback(notes as Note[]);
// //     });
// // };

// // /** Supprime une note. */
// // export const deleteNote = async (noteId: string, userId: string) => {
// //     await deleteDocument(getPrivateCollection(userId, NOTES_COLLECTION), noteId);
// // };


// // // ====================================================================
// // // 7. KANBAN TASKS (PUBLIC)
// // // ====================================================================

// // /** Détermine la couleur de la carte en fonction du statut. */
// // const getTaskColor = (status: KanbanStatus): string => {
// //     switch (status) {
// //         case 'inprogress':
// //             return '#f97316'; // Orange
// //         case 'done':
// //             return '#10b981'; // Vert
// //         case 'todo':
// //         default:
// //             return '#ef4444'; // Rouge
// //     }
// // }

// // /** Crée une nouvelle tâche Kanban. */
// // export const createKanbanTask = async (workspaceId: string, title: string, description: string, newAssignedTo: string, newDueDate: string) => { 
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Utilisateur non authentifié.");
    
// //     await addDoc(getPublicCollection(KANBAN_COLLECTION), {
// //         userId: user.uid,
// //         workspaceId: workspaceId, 
// //         title,
// //         description,
// //         status: 'todo' as KanbanStatus, 
// //         color: getTaskColor('todo'),
// //         createdAt: serverTimestamp(),
// //     });
// // };

// // /** Récupère toutes les tâches Kanban. */
// // // export const getKanbanTasks = (workspaceId: string, callback: (tasks: KanbanTask[]) => void) => { 
// // //     const tasksQuery = query(
// // //         getPublicCollection(KANBAN_COLLECTION),
// // //         where('workspaceId', '==', workspaceId)
// // //     );

// // //     return onSnapshot(tasksQuery, (snapshot) => {
// // //         const tasks = snapshot.docs.map(doc => ({
// // //             id: doc.id,
// // //             ...doc.data() as Omit<KanbanTask, 'id'>
// // //         }));
// // //         // callback(tasks as KanbanTask[]);
// // //     });
// // // };

// // export async function getKanbanTasks(workspaceId: string): Promise<KanbanTask[]> {
// //     const q = query(getPublicCollection(KANBAN_COLLECTION), where("workspaceId", "==", workspaceId));
// //     const snap = await getDocs(q);
// //     console.log("Snapshot des workspaces:", q);
    
// //     return snap.docs.map(d => ({ 
// //         id: d.id, 
// //         ...d.data() as Omit<KanbanTask, 'id'>
// //     })) as KanbanTask[];
// // }

// // /** Met à jour le statut d'une tâche Kanban. */
// // export const updateKanbanTaskStatus = async (taskId: string, newStatus: KanbanStatus) => {
// //     await updateDocument(getPublicCollection(KANBAN_COLLECTION), taskId, {
// //         status: newStatus,
// //         color: getTaskColor(newStatus)
// //     });
// // };

// // /** Supprime une tâche Kanban. */
// // export const deleteKanbanTask = async (taskId: string) => {
// //     await deleteDocument(getPublicCollection(KANBAN_COLLECTION), taskId);
// // };


// // // ====================================================================
// // // 8. COMMENTAIRES (PUBLIC)
// // // ====================================================================

// // /** 🚨 Crée un nouveau commentaire (Utilise les nouveaux champs de contenu riche) */
// // export const createComment = async (
// //     workspaceId: string, 
// //     targetId: string, 
// //     contentRaw: string,
// //     contentHtml: string,
// //     mentions: string[], 
// //     userName: string
// // ) => { 
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Utilisateur non authentifié.");

// //     await addDoc(getPublicCollection(COMMENTS_COLLECTION), {
// //         userId: user.uid,
// //         workspaceId: workspaceId, 
// //         targetId: targetId, 
// //         userName: userName, 
        
// //         // Champs mis à jour
// //         content_raw: contentRaw,
// //         content_html: contentHtml,
// //         mentions: mentions,

// //         createdAt: serverTimestamp(),
// //     });
// // };


// // /** Récupère les commentaires. */
// // export const getComments = (targetId: string, workspaceId: string, callback: (comments: Comment[]) => void) => { 
// //     const commentsQuery = query(
// //         getPublicCollection(COMMENTS_COLLECTION),
// //         where('targetId', '==', targetId),
// //         where('workspaceId', '==', workspaceId),
// //         orderBy('createdAt', 'desc')
// //     );

// //     return onSnapshot(commentsQuery, (snapshot) => {
// //         const comments = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Comment, 'id'>
// //         }));
// //         callback(comments as Comment[]);
// //     });
// // };

// // /** Supprime un commentaire. */
// // export const deleteComment = async (commentId: string) => {
// //     await deleteDocument(getPublicCollection(COMMENTS_COLLECTION), commentId);
// // };


// // // ====================================================================
// // // 9. NOTIFICATIONS (PUBLIC)
// // // ====================================================================

// // /** * Crée une nouvelle notification. */
// // export const createNotification = async (
// //     type: Notification['type'], 
// //     message: string, 
// //     authorId: string, 
// //     authorName: string, 
// //     context: Notification['context'] = {}
// // ) => {
// //     const notificationData = {
// //         type: type,
// //         message: message,
// //         createdAt: serverTimestamp(),
// //         authorId: authorId,
// //         authorName: authorName,
// //         isRead: false,
// //         context: context,
// //     };

// //     try {
// //         await addDoc(getPublicCollection(NOTIFICATIONS_COLLECTION), notificationData);
// //     } catch (error) {
// //         console.error("Erreur lors de l'ajout de la notification:", error);
// //         throw error;
// //     }
// // };

// // /** * Écoute en temps réel toutes les notifications. */
// // export const getNotificationsRealtime = (callback: (notifications: Notification[]) => void) => { 
    
// //     const notificationsQuery = query(
// //         getPublicCollection(NOTIFICATIONS_COLLECTION),
// //         orderBy('createdAt', 'desc') 
// //     ); 

// //     return onSnapshot(notificationsQuery, (snapshot) => {
// //         const notifications = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Notification, 'id'>
// //         }));
// //         callback(notifications as Notification[]);
// //     });
// // };

// // /** Met à jour le statut de lecture d'une notification. */
// // export const updateNotificationStatus = async (notificationId: string, isRead: boolean) => {
// //     await updateDocument(getPublicCollection(NOTIFICATIONS_COLLECTION), notificationId, {
// //         isRead: isRead,
// //     });
// // };


// // // ====================================================================
// // // 10. PRÉSENCE UTILISATEUR (PUBLIC)
// // // ====================================================================

// // /** Met à jour le statut de présence d'un utilisateur. */
// // export const updateMemberPresence = async (userId: string, userName: string, isOnline: boolean) => {
// //     const nowISO = new Date().toISOString(); 
    
// //     const presenceData = {
// //         uid: userId,
// //         name: userName,
// //         isOnline: isOnline,
// //         lastSeen: nowISO,
// //     };

// //     try {
// //         // Crée ou met à jour le document dont l'ID est l'UID de l'utilisateur
// //         await setDoc(doc(getPublicCollection(ONLINE_MEMBERS_COLLECTION), userId), presenceData, { merge: true });
// //     } catch (error) {
// //         console.error("Erreur lors de la mise à jour de la présence:", error);
// //         throw error;
// //     }
// // };

// // /** * Écoute en temps réel tous les membres de la collection de présence. */
// // export const getMembersRealtime = (callback: (members: Member[]) => void) => { 
    
// //     const membersQuery = query(
// //         getPublicCollection(ONLINE_MEMBERS_COLLECTION)
// //     ); 

// //     return onSnapshot(membersQuery, (snapshot) => {
// //         const members = snapshot.docs.map(doc => ({
// //             id: doc.id,
// //             ...doc.data() as Omit<Member, 'id'>
// //         }));
// //         callback(members as Member[]);
// //     }, (error) => {
// //         console.error("Erreur de l'écouteur des membres:", error);
// //     });
// // };


// // export { auth, db };

// // import { auth, db } from "./config"; 
// // import { 
// //     createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut 
// // } from "firebase/auth";
// // import { 
// //     doc, setDoc, collection, addDoc, query, where, getDocs, onSnapshot, 
// //     updateDoc, deleteDoc, serverTimestamp, Timestamp, orderBy 
// // } from "firebase/firestore";

// // // ====================================================================
// // // 1. TYPES & INTERFACES
// // // ====================================================================

// // export interface Member {
// //     id: string;
// //     uid: string;
// //     name: string;
// //     isOnline: boolean;
// //     lastSeen: string;
// // }

// // export interface KanbanTask {
// //     id: string;
// //     userId: string;
// //     workspaceId: string;
// //     title: string;
// //     description: string;
// //     status: 'todo' | 'inprogress' | 'done';
// //     assignedTo: string; 
// //     dueDate: string;
// //     color: string;
// //     createdAt: Timestamp | null;
// // }

// // export interface Comment {
// //     id: string;
// //     userId: string;
// //     targetId: string; 
// //     workspaceId: string;
// //     userName: string;
// //     content_raw: string;
// //     content_html: string;
// //     mentions: string[];
// //     createdAt: Timestamp | null;
// // }

// // // ====================================================================
// // // 2. AUTHENTIFICATION
// // // ====================================================================

// // export const registerUser = async (email: string, password: string, displayName: string) => {
// //     const feedback = await createUserWithEmailAndPassword(auth, email, password);
// //     return feedback?.user;
// // };

// // export const loginUser = async (email: string, password: string) => {
// //     const { user } = await signInWithEmailAndPassword(auth, email, password);
// //     return user;
// // };

// // export const logoutUser = () => signOut(auth);

// // // ====================================================================
// // // 3. WORKSPACES & NOTES
// // // ====================================================================

// // export const createWorkspace = async (uid: string, title: string) => {
// //     const docRef = await addDoc(collection(db, "workspaces"), {
// //         ownerId: uid, title, createdAt: serverTimestamp(), 
// //     });
// //     return docRef.id;
// // };

// // export const getUserWorkspaces = async (uid: string) => {
// //     const q = query(collection(db, "workspaces"), where("ownerId", "==", uid));
// //     const snap = await getDocs(q);
// //     return snap.docs.map(d => ({ id: d.id, ...d.data() }));
// // };

// // export const createNote = async (workspaceId: string, title: string, content: string) => {
// //     const user = auth.currentUser;
// //     if (!user) return;
// //     await addDoc(collection(db, "notes"), {
// //         workspaceId, title, content, userId: user.uid, createdAt: serverTimestamp()
// //     });
// // };

// // // ====================================================================
// // // 4. KANBAN (TEMPS RÉEL)
// // // ====================================================================

// // export const subscribeToKanbanTasks = (workspaceId: string, callback: (tasks: any[]) => void) => {
// //     const q = query(collection(db, "kanban_tasks"), where("workspaceId", "==", workspaceId));
// //     return onSnapshot(q, (snapshot) => {
// //         const tasks = snapshot.docs.map(d => ({ id: d.id, ...d.data(), column: d.data().status }));
// //         callback(tasks);
// //     });
// // };

// // export const createKanbanTask = async (wId: string, t: string, desc: string, target: string, date: string) => {
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Non authentifié");
// //     await addDoc(collection(db, "kanban_tasks"), {
// //         userId: user.uid, workspaceId: wId, title: t, description: desc,
// //         assignedTo: target, dueDate: date, status: 'todo', color: '#ef4444', createdAt: serverTimestamp()
// //     });
// // };

// // export const updateKanbanTaskStatus = async (id: string, status: string, color: string) => {
// //     await updateDoc(doc(db, "kanban_tasks", id), { status, color });
// // };

// // /** C'EST CETTE FONCTION QUI MANQUAIT DANS VOTRE DERNIÈRE ERREUR */
// // export const deleteKanbanTask = async (taskId: string) => {
// //     await deleteDoc(doc(db, "kanban_tasks", taskId));
// // };

// // // ====================================================================
// // // 5. COMMENTAIRES
// // // ====================================================================

// // export const createComment = async (
// //     workspaceId: string, targetId: string, contentRaw: string, contentHtml: string, mentions: string[], userName: string
// // ) => {
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Non authentifié");
// //     await addDoc(collection(db, "comments"), {
// //         userId: user.uid, workspaceId, targetId, userName,
// //         content_raw: contentRaw, content_html: contentHtml, mentions, createdAt: serverTimestamp()
// //     });
// // };

// // export const getComments = (targetId: string, workspaceId: string, callback: (comments: Comment[]) => void) => {
// //     const q = query(
// //         collection(db, "comments"),
// //         where("targetId", "==", targetId),
// //         where("workspaceId", "==", workspaceId),
// //         orderBy("createdAt", "asc")
// //     );
// //     return onSnapshot(q, (snapshot) => {
// //         const comments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Comment[];
// //         callback(comments);
// //     });
// // };

// // export const deleteComment = async (id: string) => {
// //     await deleteDoc(doc(db, "comments", id));
// // };

// // // ====================================================================
// // // 6. PRÉSENCE DES MEMBRES
// // // ====================================================================

// // export const updateMemberPresence = async (uid: string, name: string, isOnline: boolean) => {
// //     await setDoc(doc(db, "online_members", uid), {
// //         uid, name, isOnline, lastSeen: new Date().toISOString()
// //     }, { merge: true });
// // };

// // export const getMembersRealtime = (callback: (members: Member[]) => void) => {
// //     return onSnapshot(query(collection(db, "online_members")), (snap) => {
// //         callback(snap.docs.map(d => ({ id: d.id, ...d.data() })) as Member[]);
// //     });
// // };

// // // export { auth, db };


// // import { auth, db, firebaseConfig } from "./config"; 
// // import { 
// //     createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut 
// // } from "firebase/auth";
// // import { 
// //     doc, setDoc, collection, addDoc, query, where, getDocs, onSnapshot, 
// //     updateDoc, deleteDoc, serverTimestamp, Timestamp, orderBy 
// // } from "firebase/firestore";

// // // ====================================================================
// // // 1. TYPES & INTERFACES
// // // ====================================================================

// // export interface Member {
// //     id: string;
// //     email: string;
// //     workspaceId: string;
// //     role: string;
// //     status: string;
// //     name: string;
// //     addedAt?: any;
// // }

// // export interface KanbanTask {
// //     id: string;
// //     userId: string;
// //     workspaceId: string;
// //     title: string;
// //     description: string;
// //     status: 'todo' | 'inprogress' | 'done';
// //     assignedTo: string; 
// //     dueDate: string;
// //     color: string;
// //     createdAt: Timestamp | null;
// // }

// // // ====================================================================
// // // 2. AUTHENTIFICATION
// // // ====================================================================

// // export const registerUser = async (email: string, password: string) => {
// //     const feedback = await createUserWithEmailAndPassword(auth, email, password);
// //     return feedback?.user;
// // };

// // export const loginUser = async (email: string, password: string) => {
// //     const { user } = await signInWithEmailAndPassword(auth, email, password);
// //     return user;
// // };

// // export const logoutUser = () => signOut(auth);

// // // ====================================================================
// // // 3. WORKSPACES & NOTES
// // // ====================================================================

// // export const createWorkspace = async (uid: string, title: string) => {
// //     const docRef = await addDoc(collection(db, "workspaces"), {
// //         ownerId: uid, title, createdAt: serverTimestamp(), 
// //     });
// //     return docRef.id;
// // };

// // export const getUserWorkspaces = async (uid: string) => {
// //     const q = query(collection(db, "workspaces"), where("ownerId", "==", uid));
// //     const snap = await getDocs(q);
// //     return snap.docs.map(d => ({ id: d.id, ...d.data() }));
// // };

// // // ====================================================================
// // // 4. KANBAN (TEMPS RÉEL)
// // // ====================================================================

// // export const subscribeToKanbanTasks = (workspaceId: string, callback: (tasks: any[]) => void) => {
// //     const q = query(collection(db, "kanban_tasks"), where("workspaceId", "==", workspaceId));
// //     return onSnapshot(q, (snapshot) => {
// //         const tasks = snapshot.docs.map(d => ({ 
// //             id: d.id, 
// //             ...d.data(), 
// //             column: d.data().status // Mappe status vers column pour le composant
// //         }));
// //         callback(tasks);
// //     });
// // };

// // export const createKanbanTask = async (wId: string, t: string, desc: string, target: string, date: string) => {
// //     const user = auth.currentUser;
// //     if (!user) throw new Error("Non authentifié");
// //     await addDoc(collection(db, "kanban_tasks"), {
// //         userId: user.uid, 
// //         workspaceId: wId, 
// //         title: t, 
// //         description: desc,
// //         assignedTo: target, 
// //         dueDate: date, 
// //         status: 'todo', 
// //         color: '#ef4444', 
// //         createdAt: serverTimestamp()
// //     });
// // };

// // export const updateKanbanTaskStatus = async (id: string, status: string, color: string) => {
// //     await updateDoc(doc(db, "kanban_tasks", id), { status, color });
// // };

// // export const deleteKanbanTask = async (taskId: string) => {
// //     await deleteDoc(doc(db, "kanban_tasks", taskId));
// // };

// // // ====================================================================
// // // 5. MEMBRES & PRÉSENCE
// // // ====================================================================

// // export const getMembersByWorkspace = (workspaceId: string, callback: (members: any[]) => void) => {
// //     const q = query(collection(db, "members"), where("workspaceId", "==", workspaceId));
// //     return onSnapshot(q, (snap) => {
// //         callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
// //     });
// // };

// // // Exportation de TOUT le nécessaire pour Kanban.tsx
// // export { auth, db, firebaseConfig };


// import { auth, db, firebaseConfig } from "./config"; 
// import { 
//     createUserWithEmailAndPassword, 
//     signInWithEmailAndPassword, 
//     signOut 
// } from "firebase/auth";
// import { 
//     doc, 
//     setDoc, 
//     collection, 
//     addDoc, 
//     query, 
//     where, 
//     getDocs, 
//     onSnapshot, 
//     updateDoc, 
//     deleteDoc, 
//     serverTimestamp, 
//     Timestamp, 
//     orderBy 
// } from "firebase/firestore";

// // ====================================================================
// // 1. TYPES & INTERFACES
// // ====================================================================

// export interface Member {
//     id: string;
//     email: string;
//     workspaceId: string;
//     role: string;
//     status: string;
//     name: string;
//     addedAt?: any;
//     isOnline?: boolean;
//     lastSeen?: string;
// }

// export interface KanbanTask {
//     id: string;
//     userId: string;
//     workspaceId: string;
//     title: string;
//     description: string;
//     status: 'todo' | 'inprogress' | 'done';
//     assignedTo: string; 
//     dueDate: string;
//     color: string;
//     createdAt: Timestamp | null;
// }

// export interface Comment {
//     id: string;
//     userId: string;
//     targetId: string; 
//     workspaceId: string;
//     userName: string;
//     content_raw: string;
//     content_html: string;
//     mentions: string[];
//     createdAt: Timestamp | null;
// }

// // ====================================================================
// // 2. AUTHENTIFICATION
// // ====================================================================

// export const registerUser = async (email: string, password: string) => {
//     const feedback = await createUserWithEmailAndPassword(auth, email, password);
//     return feedback?.user;
// };

// export const loginUser = async (email: string, password: string) => {
//     const { user } = await signInWithEmailAndPassword(auth, email, password);
//     return user;
// };

// export const logoutUser = () => signOut(auth);

// // ====================================================================
// // 3. WORKSPACES
// // ====================================================================

// export const createWorkspace = async (uid: string, title: string) => {
//     const docRef = await addDoc(collection(db, "workspaces"), {
//         ownerId: uid, 
//         title, 
//         createdAt: serverTimestamp(), 
//     });
//     return docRef.id;
// };

// export const getUserWorkspaces = async (uid: string) => {
//     const q = query(collection(db, "workspaces"), where("ownerId", "==", uid));
//     const snap = await getDocs(q);
//     return snap.docs.map(d => ({ id: d.id, ...d.data() }));
// };

// // ====================================================================
// // 4. KANBAN (TEMPS RÉEL)
// // ====================================================================

// export const subscribeToKanbanTasks = (workspaceId: string, callback: (tasks: any[]) => void) => {
//     const q = query(
//         collection(db, "kanban_tasks"), 
//         where("workspaceId", "==", workspaceId),
//         orderBy("createdAt", "desc")
//     );
//     return onSnapshot(q, (snapshot) => {
//         const tasks = snapshot.docs.map(d => ({ 
//             id: d.id, 
//             ...d.data(), 
//             column: d.data().status 
//         }));
//         callback(tasks);
//     });
// };

// export const createKanbanTask = async (wId: string, t: string, desc: string, target: string, date: string) => {
//     const user = auth.currentUser;
//     if (!user) throw new Error("Non authentifié");
//     await addDoc(collection(db, "kanban_tasks"), {
//         userId: user.uid, 
//         workspaceId: wId, 
//         title: t, 
//         description: desc,
//         assignedTo: target, 
//         dueDate: date, 
//         status: 'todo', 
//         color: '#ef4444', 
//         createdAt: serverTimestamp()
//     });
// };

// export const updateKanbanTaskStatus = async (id: string, status: string, color: string) => {
//     await updateDoc(doc(db, "kanban_tasks", id), { status, color });
// };

// export const deleteKanbanTask = async (taskId: string) => {
//     await deleteDoc(doc(db, "kanbas_tasks", taskId));
// };

// // ====================================================================
// // 5. COMMENTAIRES (Correction erreur Commentaire.tsx)
// // ====================================================================

// export const createComment = async (
//     workspaceId: string, 
//     targetId: string, 
//     contentRaw: string, 
//     contentHtml: string, 
//     mentions: string[], 
//     userName: string
// ) => {
//     const user = auth.currentUser;
//     if (!user) throw new Error("Non authentifié");
//     await addDoc(collection(db, "comments"), {
//         userId: user.uid, 
//         workspaceId, 
//         targetId, 
//         userName,
//         content_raw: contentRaw, 
//         content_html: contentHtml, 
//         mentions, 
//         createdAt: serverTimestamp()
//     });
// };

// export const getComments = (targetId: string, workspaceId: string, callback: (comments: Comment[]) => void) => {
//     const q = query(
//         collection(db, "comments"),
//         where("targetId", "==", targetId),
//         where("workspaceId", "==", workspaceId),
//         orderBy("createdAt", "asc")
//     );
//     return onSnapshot(q, (snapshot) => {
//         const comments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Comment[];
//         callback(comments);
//     });
// };

// export const deleteComment = async (id: string) => {
//     await deleteDoc(doc(db, "comments", id));
// };

// // ====================================================================
// // 6. GESTION DES MEMBRES & PRÉSENCE
// // ====================================================================

// export const getMembersRealtime = (workspaceId: string, callback: (members: Member[]) => void) => {
//     const q = query(
//         collection(db, "members"), 
//         where("workspaceId", "==", workspaceId)
//     );
//     return onSnapshot(q, (snap) => {
//         callback(snap.docs.map(d => ({ id: d.id, ...d.data() })) as Member[]);
//     });
// };

// export const updateMemberPresence = async (uid: string, name: string, isOnline: boolean) => {
//     if (!uid) return;
//     try {
//         await setDoc(doc(db, "online_members", uid), {
//             uid, name, isOnline, lastSeen: new Date().toISOString()
//         }, { merge: true });
//     } catch (error) {
//         console.error("Erreur Presence:", error);
//     }
// };

// // ====================================================================
// // 7. EXPORTS FINAUX
// // ====================================================================

// export { auth, db, firebaseConfig };



import { auth, db, firebaseConfig } from "./config"; 
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut 
} from "firebase/auth";
import { 
    doc, 
    setDoc, 
    collection, 
    addDoc, 
    query, 
    where, 
    getDocs, 
    onSnapshot, 
    updateDoc, 
    deleteDoc, 
    serverTimestamp, 
    Timestamp 
} from "firebase/firestore";

// ====================================================================
// 1. TYPES & INTERFACES
// ====================================================================

export interface Member {
    id: string;
    email: string;
    workspaceId: string;
    role: string;
    status: string;
    name: string;
    addedAt?: any;
    isOnline?: boolean;
    lastSeen?: string;
}

export interface KanbanTask {
    id: string;
    userId: string;
    workspaceId: string;
    title: string;
    description: string;
    status: 'todo' | 'inprogress' | 'done';
    assignedTo: string; 
    dueDate: string;
    color: string;
    createdAt: Timestamp | null;
}

export interface Comment {
    id: string;
    userId: string;
    targetId: string; 
    workspaceId: string;
    userName: string;
    content_raw: string;
    content_html: string;
    mentions: string[];
    createdAt: Timestamp | null;
}

// ====================================================================
// 2. AUTHENTIFICATION
// ====================================================================

export const registerUser = async (email: string, password: string) => {
    const feedback = await createUserWithEmailAndPassword(auth, email, password);
    return feedback?.user;
};

export const loginUser = async (email: string, password: string) => {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
};

export const logoutUser = () => signOut(auth);

// ====================================================================
// 3. WORKSPACES
// ====================================================================

export const createWorkspace = async (uid: string, title: string) => {
    const docRef = await addDoc(collection(db, "workspaces"), {
        ownerId: uid, 
        title, 
        createdAt: serverTimestamp(), 
    });
    return docRef.id;
};

export const getUserWorkspaces = async (uid: string) => {
    const q = query(collection(db, "workspaces"), where("ownerId", "==", uid));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// ====================================================================
// 4. KANBAN (TEMPS RÉEL CORRIGÉ)
// ====================================================================

export const subscribeToKanbanTasks = (workspaceId: string, callback: (tasks: any[]) => void) => {
    // On retire le orderBy côté serveur pour éviter les erreurs d'index Firestore
    const q = query(
        collection(db, "kanban_tasks"), 
        where("workspaceId", "==", workspaceId)
    );

    return onSnapshot(q, (snapshot) => {
        const tasks = snapshot.docs.map(d => ({ 
            id: d.id, 
            ...d.data(), 
            column: d.data().status 
        }));

        // Tri manuel côté client pour s'assurer que les tâches s'affichent même sans createdAt
        
    const sortedTasks = tasks.sort((a, b) => {
    const timeA = (a as KanbanTask).createdAt?.toMillis() || 0;
    const timeB = (b as KanbanTask).createdAt?.toMillis() || 0;
    return timeB - timeA;
    });

        callback(sortedTasks);
    }, (error) => {
        console.error("Erreur Firestore (Abonnement tâches):", error);
    });
};

export const createKanbanTask = async (wId: string, t: string, desc: string, target: string, date: string) => {
    const user = auth.currentUser;
    if (!user) throw new Error("Non authentifié");
    
    await addDoc(collection(db, "kanban_tasks"), {
        userId: user.uid, 
        workspaceId: wId, 
        title: t, 
        description: desc,
        assignedTo: target, 
        dueDate: date, 
        status: 'todo', 
        color: '#ef4444', 
        createdAt: serverTimestamp()
    });
};

export const updateKanbanTaskStatus = async (id: string, status: string, color: string) => {
    await updateDoc(doc(db, "kanban_tasks", id), { status, color });
};

export const deleteKanbanTask = async (taskId: string) => {
    // Correction du nom de la collection (kanban_tasks)
    await deleteDoc(doc(db, "kanban_tasks", taskId));
};

// ====================================================================
// 5. COMMENTAIRES
// ====================================================================

export const createComment = async (
    workspaceId: string, 
    targetId: string, 
    contentRaw: string, 
    contentHtml: string, 
    mentions: string[], 
    userName: string
) => {
    const user = auth.currentUser;
    if (!user) throw new Error("Non authentifié");
    await addDoc(collection(db, "comments"), {
        userId: user.uid, 
        workspaceId, 
        targetId, 
        userName,
        content_raw: contentRaw, 
        content_html: contentHtml, 
        mentions, 
        createdAt: serverTimestamp()
    });
};

export const getComments = (targetId: string, workspaceId: string, callback: (comments: Comment[]) => void) => {
    const q = query(
        collection(db, "comments"),
        where("targetId", "==", targetId),
        where("workspaceId", "==", workspaceId)
    );
    
    return onSnapshot(q, (snapshot) => {
        const comments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Comment[];
        // Tri manuel pour éviter l'index composite obligatoire
        const sortedComments = comments.sort((a, b) => (a.createdAt?.toMillis() || 0) - (b.createdAt?.toMillis() || 0));
        callback(sortedComments);
    });
};

export const deleteComment = async (id: string) => {
    await deleteDoc(doc(db, "comments", id));
};

// ====================================================================
// 6. GESTION DES MEMBRES & PRÉSENCE
// ====================================================================

export const getMembersRealtime = (workspaceId: string, callback: (members: Member[]) => void) => {
    const q = query(
        collection(db, "members"), 
        where("workspaceId", "==", workspaceId)
    );
    return onSnapshot(q, (snap) => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })) as Member[]);
    });
};

export const updateMemberPresence = async (uid: string, name: string, isOnline: boolean) => {
    if (!uid) return;
    try {
        await setDoc(doc(db, "online_members", uid), {
            uid, name, isOnline, lastSeen: new Date().toISOString()
        }, { merge: true });
    } catch (error) {
        console.error("Erreur Presence:", error);
    }
};

// ====================================================================
// 7. EXPORTS FINAUX
// ====================================================================

export { auth, db, firebaseConfig };