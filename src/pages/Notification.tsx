// import React, { useState, useEffect, useCallback } from 'react';
// import { initializeApp } from 'firebase/app';
// import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
// import { getFirestore, doc, addDoc, onSnapshot, collection, query,updateDoc, serverTimestamp } from 'firebase/firestore';
// import { Link } from 'react-router-dom';

// // Définition de l'interface pour une notification (pour le typage TypeScript)
// interface Notification {
//     id: string;
//     // Ajout du type de notification
//     type: 'mention' | 'attribution' | 'status_change' | 'general'; 
//     message: string;
//     createdAt: { seconds: number, nanoseconds: number } | Date;
//     authorId: string;
//     authorName: string;
//     isRead: boolean;
//     // Ajout du contexte pour les détails spécifiques (qui, quoi)
//     context?: { 
//         targetUser?: string; // Utilisé pour les mentions
//         oldStatus?: string;  // Utilisé pour les changements de statut
//         newStatus?: string;  // Utilisé pour les changements de statut
//         item?: string;       // L'élément (tâche, document, etc.) concerné
//     }
// }

// // --- CONFIGURATION FIREBASE OBLIGATOIRE ---
// // Les variables globales sont fournies par l'environnement
// const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
// const firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');
// const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

// // Initialisation de Firebase
// let app: any, db: any, auth: any;
// if (Object.keys(firebaseConfig).length > 0) {
//     app = initializeApp(firebaseConfig);
//     db = getFirestore(app);
//     auth = getAuth(app);
// }

// // Chemin de la collection publique pour les notifications
// const NOTIFICATIONS_COLLECTION_PATH = `/artifacts/${appId}/public/data/notifications`;

// // Fonction pour générer un nom d'utilisateur simple à partir de l'UID
// const generateUsername = (uid: string): string => {
//     return "Utilisateur-" + uid.substring(0, 6);
// };

// // Composant Principal de la Page Notifications
// const App: React.FC = () => {
//     const [notifications, setNotifications] = useState<Notification[]>([]);
//     const [newMessage, setNewMessage] = useState<string>('');
//     // État pour le type de notification sélectionné dans le formulaire
//     const [notificationType, setNotificationType] = useState<Notification['type']>('general'); 

//     const [userId, setUserId] = useState<string | null>(null);
//     const [isAuthReady, setIsAuthReady] = useState<boolean>(false);
//     const [isLoading, setIsLoading] = useState<boolean>(true);
//     const [isSaving, setIsSaving] = useState<boolean>(false);

//     // 1. Authentification
//     useEffect(() => {
//         if (!app || !auth) {
//             console.error("Firebase non configuré.");
//             setIsAuthReady(true);
//             setIsLoading(false);
//             return;
//         }

//         const authenticate = async () => {
//             try {
//                 if (initialAuthToken) {
//                     await signInWithCustomToken(auth, initialAuthToken);
//                 } else {
//                     await signInAnonymously(auth);
//                 }
//             } catch (error) {
//                 console.error("Erreur d'authentification Firebase:", error);
//             }
//         };

//         const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
//             if (user) {
//                 setUserId(user.uid);
//             } else {
//                 setUserId(crypto.randomUUID()); // ID temporaire si anonyme
//             }
//             setIsAuthReady(true);
//             setIsLoading(false);
//         });

//         authenticate();
//         return () => unsubscribeAuth();
//     }, []);

//     // 2. Écoute des notifications en temps réel (onSnapshot)
//     useEffect(() => {
//         if (!isAuthReady || !db) return;
        
//         // Requête : Tri par date de création (du plus récent au plus ancien)
//         const q = query(collection(db, NOTIFICATIONS_COLLECTION_PATH));

//         const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
//             const newNotifications: Notification[] = [];
//             snapshot.forEach((doc) => {
//                 const data = doc.data();
//                 newNotifications.push({
//                     id: doc.id,
//                     type: data.type || 'general', // Utilise le nouveau champ type
//                     message: data.message,
//                     createdAt: data.createdAt ? (data.createdAt.toDate ? data.createdAt.toDate() : data.createdAt) : new Date(), // Handle Timestamp type
//                     authorId: data.authorId,
//                     authorName: data.authorName,
//                     isRead: data.isRead || false, 
//                     context: data.context,
//                 } as Notification);
//             });

//             // Trier les notifications par date (plus récentes en premier)
//             newNotifications.sort((a, b) => {
//                 const dateA = a.createdAt instanceof Date ? a.createdAt.getTime() : a.createdAt.seconds * 1000;
//                 const dateB = b.createdAt instanceof Date ? b.createdAt.getTime() : b.createdAt.seconds * 1000;
//                 return dateB - dateA;
//             });

//             setNotifications(newNotifications);
//         }, (error) => {
//             console.error("Erreur lors de la récupération des notifications:", error);
//         });

//         return () => unsubscribeSnapshot(); // Nettoyage
//     }, [isAuthReady, db]);

//     // 3. Ajouter une nouvelle notification
//     const handleAddNotification = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!db || !userId || !newMessage.trim()) return;

//         setIsSaving(true);
        
//         // Détermination du contexte pour la démo
//         let contextData = {};
//         let displayMessage = newMessage.trim();

//         if (notificationType === 'attribution') {
//             contextData = { item: displayMessage.substring(0, 30) || 'Nouvelle Tâche' };
//             displayMessage = `Attribution de la tâche "${displayMessage}"`;
//         } else if (notificationType === 'status_change') {
//             contextData = { item: displayMessage.substring(0, 30) || 'Tâche XYZ', oldStatus: 'En cours', newStatus: 'Terminé' };
//             displayMessage = `Statut mis à jour pour l'élément "${displayMessage}"`;
//         } else if (notificationType === 'mention') {
//             contextData = { item: displayMessage.substring(0, 30) || 'Document ABC', targetUser: generateUsername(userId) };
//             displayMessage = `Vous a mentionné dans "${displayMessage}"`;
//         }
        
//         const notificationData = {
//             type: notificationType, // Utilisation du type sélectionné
//             message: displayMessage,
//             createdAt: serverTimestamp(),
//             authorId: userId,
//             authorName: generateUsername(userId),
//             isRead: false,
//             context: contextData,
//         };

//         try {
//             await addDoc(collection(db, NOTIFICATIONS_COLLECTION_PATH), notificationData);
//             setNewMessage('');
//             setNotificationType('general'); // Réinitialisation après l'envoi
//         } catch (error) {
//             console.error("Erreur lors de l'ajout de la notification:", error);
//         } finally {
//             setIsSaving(false);
//         }
//     };
    
//     // 4. Marquer comme lu (Fonctionnalité simple)
//     const handleMarkAsRead = async (id: string, isCurrentlyRead: boolean) => {
//         if (!db) return;

//         const notifDocRef = doc(db, NOTIFICATIONS_COLLECTION_PATH, id);
//         try {
//              // Inverse l'état de lecture
//             await updateDoc(notifDocRef, { 
//                 isRead: !isCurrentlyRead 
//             });
//         } catch (error) {
//             console.error("Erreur lors de la mise à jour du statut de lecture:", error);
//         }
//     };

//     // Fonctions utilitaires de rendu
//     const formatTime = (date: Date): string => {
//         return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
//     };

//     const unreadCount = notifications.filter(n => !n.isRead).length;

//     // Fonction pour déterminer l'icône et la couleur en fonction du type
//     const getNotificationStyle = (type: Notification['type'], isRead: boolean) => {
//         const base = isRead ? 'text-gray-400' : 'font-bold';
//         switch (type) {
//             case 'mention': return { icon: '💬', color: isRead ? 'text-blue-300' : 'text-blue-500', hover: 'hover:border-blue-500/50' };
//             case 'attribution': return { icon: '🧑‍💻', color: isRead ? 'text-purple-300' : 'text-purple-500', hover: 'hover:border-purple-500/50' };
//             case 'status_change': return { icon: '✅', color: isRead ? 'text-green-300' : 'text-green-500', hover: 'hover:border-green-500/50' };
//             case 'general':
//             default: return { icon: '📢', color: isRead ? 'text-amber-300' : 'text-amber-500', hover: 'hover:border-amber-500/50' };
//         }
//     }

//     // Fonction pour rendre le contenu détaillé selon le type
//     const renderNotificationContent = (notif: Notification) => {
//         const authorSpan = <span className="font-bold text-gray-700">{notif.authorName}</span>;
//         const itemSpan = (item: string) => <span className="font-mono bg-gray-200 text-gray-700 px-1 rounded text-xs">{item}</span>;
        
//         switch (notif.type) {
//             case 'mention':
//                 return (
//                     <p className="text-sm">
//                         {authorSpan} vous a <span className="text-blue-600 font-semibold">mentionné</span> dans {itemSpan(notif.context?.item || 'un commentaire')}.
//                     </p>
//                 );
//             case 'attribution':
//                 return (
//                     <p className="text-sm">
//                         {authorSpan} vous a <span className="text-purple-600 font-semibold">attribué</span> l'élément {itemSpan(notif.context?.item || 'une nouvelle tâche')}.
//                     </p>
//                 );
//             case 'status_change':
//                 return (
//                     <p className="text-sm">
//                         Le statut de l'élément {itemSpan(notif.context?.item || 'un document')} a changé de <span className="font-mono bg-yellow-100 p-0.5 rounded text-xs">{notif.context?.oldStatus || 'En Cours'}</span> à <span className="font-mono bg-green-100 p-0.5 rounded text-xs text-green-700">{notif.context?.newStatus || 'Terminé'}</span>.
//                     </p>
//                 );
//             case 'general':
//             default:
//                 return (
//                     <p className="text-sm italic text-gray-600">
//                         {notif.message}
//                     </p>
//                 );
//         }
//     };

//     if (isLoading) {
//         return (
//             <div className="flex justify-center items-center h-screen bg-gray-100">
//                 <div className="p-8 bg-white rounded-xl shadow-xl flex items-center">
//                     <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                     </svg>
//                     <p className="text-lg text-blue-500 font-medium">Chargement du centre de notifications...</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="p-4 md:p-8 min-h-screen bg-gray-50 flex justify-center">
//             <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden h-fit">
                
//                 {/* Header */}
//                 <div className="bg-gradient-to-r from-yellow-500 to-amber-600 p-6 text-white flex items-center justify-between rounded-t-xl">
//                     <h1 className="text-3xl font-bold tracking-wider flex items-center">
//                         🔔 Centre de Notification
//                     </h1>
//                     <span className="text-xl font-extrabold bg-red-600 px-3 py-1 rounded-full shadow-lg">
//                         {unreadCount} {unreadCount > 1 ? 'Non lues' : 'Non lue'}
//                     </span>
//                 </div>

//                 {/* Formulaire d'ajout de notification */}
//                 <form onSubmit={handleAddNotification} className="p-4 border-b border-gray-200 bg-white shadow-inner">
//                     <div className="flex gap-2 mb-2">
//                         <select
//                             value={notificationType}
//                             onChange={(e) => setNotificationType(e.target.value as Notification['type'])}
//                             className="p-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-1 focus:ring-blue-500 transition duration-150"
//                         >
//                             <option value="general">📢 Général</option>
//                             <option value="attribution">🧑‍💻 Attribution</option>
//                             <option value="mention">💬 Mention</option>
//                             <option value="status_change">✅ Changement de Statut</option>
//                         </select>
//                         <input
//                             type="text"
//                             value={newMessage}
//                             onChange={(e) => setNewMessage(e.target.value)}
//                             placeholder="Entrez le sujet de l'alerte pour l'équipe..."
//                             className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition duration-150"
//                             disabled={isSaving}
//                             maxLength={150}
//                         />
//                     </div>
//                     <button
//                         type="submit"
//                         disabled={isSaving || newMessage.trim().length === 0}
//                         className="w-full bg-amber-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-amber-600 transition duration-150 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
//                     >
//                         {isSaving ? (
//                             <svg className="animate-spin h-5 w-5 text-white mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                             </svg>
//                         ) : 'Poster la Notification'}
//                     </button>
//                 </form>

//                 {/* Liste des notifications */}
//                 <div className="p-4 md:p-6 space-y-3">
//                     {notifications.length === 0 ? (
//                         <p className="text-gray-500 p-4 bg-yellow-50 rounded-lg text-center border border-dashed border-yellow-200">
//                             Aucune alerte récente. Soyez le premier à en poster une !
//                         </p>
//                     ) : (
//                         notifications.map(notif => {
//                             const styles = getNotificationStyle(notif.type, notif.isRead);
//                             return (
//                                 <div 
//                                     key={notif.id} 
//                                     className={`flex items-start p-4 rounded-xl transition duration-200 border ${notif.isRead ? 'bg-gray-100 border-gray-200 opacity-75' : `bg-white border-l-4 ${styles.color} shadow-md ${styles.hover}`}`}
//                                 >
//                                     <div className="flex-shrink-0 mr-4 mt-1">
//                                         <span className={`text-xl ${styles.color}`}>
//                                             {styles.icon}
//                                         </span>
//                                     </div>
                                    
//                                     <div className="flex-grow min-w-0">
//                                         {/* Rendu dynamique du contenu */}
//                                         {renderNotificationContent(notif)}
                                        
//                                         <p className="text-xs text-gray-400 mt-1">
//                                             Posté par <span className="font-semibold text-gray-600">{notif.authorName}</span> à {notif.createdAt instanceof Date ? formatTime(notif.createdAt) : formatTime(new Date(notif.createdAt.seconds * 1000))}
//                                         </p>
//                                     </div>

//                                     {/* Bouton Marquer comme lu/non lu */}
//                                     <button
//                                         onClick={() => handleMarkAsRead(notif.id, notif.isRead)}
//                                         className={`ml-4 flex-shrink-0 text-xs font-bold py-1 px-2 rounded-full transition duration-150 ${notif.isRead ? 'bg-gray-200 text-gray-600 hover:bg-gray-300' : 'bg-amber-100 text-amber-700 hover:bg-amber-200'}`}
//                                     >
//                                         {notif.isRead ? 'Non lu' : 'Lu'}
//                                     </button>
//                                 </div>
//                             );
//                         })
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default App;



import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth,   onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, addDoc, onSnapshot, collection, query, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Link } from 'react-router-dom';

// --- INTERFACES ---
interface Notification {
    id: string;
    type: 'mention' | 'attribution' | 'status_change' | 'general'; 
    message: string;
    createdAt: { seconds: number, nanoseconds: number } | Date;
    authorId: string;
    authorName: string;
    isRead: boolean;
    context?: { 
        targetUser?: string; 
        oldStatus?: string; 
        newStatus?: string; 
        item?: string; 
    }
}

// --- CONFIGURATION FIREBASE ---
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

let app: any, db: any, auth: any;
if (Object.keys(firebaseConfig).length > 0) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
}

const NOTIFICATIONS_COLLECTION_PATH = `/artifacts/${appId}/public/data/notifications`;
const generateUsername = (uid: string): string => "Utilisateur-" + uid.substring(0, 6);

// --- COMPOSANT SIDEBAR ---
const Sidebar = () => {
    const menuItems = [
        { name: 'Tableau de bord', path: '/', icon: '📊' },
        { name: 'Kanban', path: '/kanban', icon: '📋' },
        { name: 'Notes', path: '/notes', icon: '📝' },
        { name: 'Commentaires', path: '/comments', icon: '💬' },
        { name: 'Notifications', path: '/notifications', icon: '🔔', active: true },
        { name: 'Paramètres', path: '/settings', icon: '⚙️' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 hidden md:flex">
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-black text-amber-600 tracking-tighter">MY APP</h2>
            </div>
            <nav className="flex-grow p-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                            item.active 
                            ? 'bg-amber-50 text-amber-600 shadow-sm border border-amber-100' 
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                    >
                        <span className="text-lg">{item.icon}</span>
                        {item.name}
                    </Link>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3 px-4 py-2 text-xs text-gray-400 font-medium">
                    v1.0.4 - Production
                </div>
            </div>
        </aside>
    );
};

const App: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [newMessage, setNewMessage] = useState<string>('');
    const [notificationType, setNotificationType] = useState<Notification['type']>('general'); 
    const [userId, setUserId] = useState<string | null>(null);
    const [isAuthReady, setIsAuthReady] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isSaving, setIsSaving] = useState<boolean>(false);

    // 1. Authentification
    useEffect(() => {
        if (!app || !auth) {
            setIsAuthReady(true);
            setIsLoading(false);
            return;
        }
        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            setUserId(user ? user.uid : crypto.randomUUID());
            setIsAuthReady(true);
            setIsLoading(false);
        });
        return () => unsubscribeAuth();
    }, []);

    // 2. Temps Réel Firestore
    useEffect(() => {
        if (!isAuthReady || !db) return;
        const q = query(collection(db, NOTIFICATIONS_COLLECTION_PATH));
        const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
            const newNotifications: Notification[] = [];
            snapshot.forEach((doc) => {
                const data = doc.data();
                newNotifications.push({ id: doc.id, ...data, createdAt: data.createdAt?.toDate?.() || new Date() } as Notification);
            });
            setNotifications(newNotifications.sort((a, b) => (b.createdAt as Date).getTime() - (a.createdAt as Date).getTime()));
        });
        return () => unsubscribeSnapshot();
    }, [isAuthReady, db]);

    // 3. Actions
    const handleAddNotification = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!db || !userId || !newMessage.trim()) return;
        setIsSaving(true);
        try {
            await addDoc(collection(db, NOTIFICATIONS_COLLECTION_PATH), {
                type: notificationType,
                message: newMessage.trim(),
                createdAt: serverTimestamp(),
                authorId: userId,
                authorName: generateUsername(userId),
                isRead: false,
            });
            setNewMessage('');
        } catch (error) { console.error(error); } finally { setIsSaving(false); }
    };

    const handleMarkAsRead = async (id: string, isCurrentlyRead: boolean) => {
        if (!db) return;
        await updateDoc(doc(db, NOTIFICATIONS_COLLECTION_PATH, id), { isRead: !isCurrentlyRead });
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    if (isLoading) return <div className="h-screen flex items-center justify-center">Chargement...</div>;

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* --- SIDEBAR A GAUCHE --- */}
            <Sidebar />

            {/* --- CONTENU A DROITE --- */}
            <main className="flex-1 overflow-y-auto p-4 md:p-10">
                <div className="max-w-3xl mx-auto">
                    
                    {/* Header Moderne */}
                    <header className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Notifications</h1>
                            <p className="text-gray-500 font-medium">Gérez les alertes de votre équipe</p>
                        </div>
                        <div className="bg-amber-500 text-white px-4 py-2 rounded-2xl font-bold shadow-lg shadow-amber-200">
                            {unreadCount} nouvelles
                        </div>
                    </header>

                    {/* Zone de saisie */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
                        <form onSubmit={handleAddNotification} className="space-y-4">
                            <div className="flex flex-col md:flex-row gap-3">
                                <select
                                    value={notificationType}
                                    onChange={(e) => setNotificationType(e.target.value as Notification['type'])}
                                    className="p-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 font-bold text-gray-700"
                                >
                                    <option value="general">📢 Général</option>
                                    <option value="attribution">🧑‍💻 Task</option>
                                    <option value="mention">💬 Mention</option>
                                </select>
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Écrire une alerte..."
                                    className="flex-grow p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 placeholder:text-gray-400"
                                    disabled={isSaving}
                                />
                                <button
                                    type="submit"
                                    disabled={isSaving || !newMessage.trim()}
                                    className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black transition-all disabled:opacity-50"
                                >
                                    Poster
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Liste des notifications */}
                    <div className="space-y-4">
                        {notifications.length === 0 ? (
                            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100 text-gray-400 font-medium">
                                Aucun message pour le moment.
                            </div>
                        ) : (
                            notifications.map(notif => (
                                <div 
                                    key={notif.id} 
                                    className={`group flex items-center p-5 rounded-3xl transition-all border ${
                                        notif.isRead ? 'bg-transparent border-transparent grayscale' : 'bg-white border-gray-100 shadow-sm'
                                    }`}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl mr-4 ${
                                        notif.isRead ? 'bg-gray-100' : 'bg-amber-100'
                                    }`}>
                                        {notif.type === 'mention' ? '💬' : notif.type === 'attribution' ? '🧑‍💻' : '📢'}
                                    </div>
                                    <div className="flex-grow">
                                        <p className={`text-sm ${notif.isRead ? 'text-gray-400' : 'text-gray-900 font-semibold'}`}>
                                            {notif.message}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {notif.authorName} • {new Date(notif.createdAt as Date).toLocaleTimeString()}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleMarkAsRead(notif.id, notif.isRead)}
                                        className={`ml-4 p-2 rounded-xl transition-colors ${
                                            notif.isRead ? 'bg-gray-100 text-gray-400' : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                                        }`}
                                    >
                                        {notif.isRead ? 'Réouvrir' : 'Lu'}
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;


