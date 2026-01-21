

// import React, { useState, useEffect, useCallback } from 'react';
// // 🚨 Le chemin doit être adapté à votre structure
// import { auth, createComment, getComments, type Comment } from "../firebase/firebaseService"; 

// // ====================================================================
// // 🔹 PROPS MOCKÉES ET LOGIQUE DE PARSING
// // ====================================================================

// // MOCK USERS : UTILISE UN CHAMP 'uid' POUR LA CONCORDANCE AVEC FIREBASE AUTH
// const MOCK_USERS = [
//     // 💡 REMPLACEZ CES UID PAR DES UID RÉELS D'UTILISATEURS DE TEST.
//     { uid: 'YOUR_AUTH_UID_1', displayName: 'Jean.Dupont', profileUrl: '#profile-jean' },
//     { uid: 'YOUR_AUTH_UID_2', displayName: 'Marie.Curie', profileUrl: '#profile-marie' },
//     { uid: 'YOUR_AUTH_UID_3', displayName: 'Pierre.Smith', profileUrl: '#profile-pierre' },
// ];

// // 💡 Mise à jour : recherche par l'UID de Firebase Auth
// const findUserByUid = (uid: string) => MOCK_USERS.find(u => u.uid === uid);
// const findUserByDisplayName = (displayName: string) => MOCK_USERS.find(u => u.displayName.toLowerCase() === displayName.toLowerCase());

// // 🔹 Parsing mentions et génération HTML minimal (Logique inchangée)
// const parseMentionsAndGenerateHtml = (inputContent: string) => {
//     const mentionRegex = /@([a-zA-Z0-9.]+)/g;
//     const mentionedUserUids = new Set<string>(); // Stocke les UID

//     let contentHtml = inputContent;

//     contentHtml = contentHtml.replace(mentionRegex, (match, displayName) => {
//         const user = findUserByDisplayName(displayName);
//         if (user) {
//             mentionedUserUids.add(user.uid); // Utilise l'UID pour l'enregistrement
//             return `<a href="${user.profileUrl}" class="text-blue-600 hover:text-blue-800 font-semibold">@${user.displayName}</a>`;
//         }
//         return match;
//     });

//     contentHtml = contentHtml.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
//                              .replace(/\*(.*?)\*/g, '<em>$1</em>')
//                              .replace(/- (.*?)(\n|$)/g, '<li>$1</li>')
//                              .replace(/\n/g, '<br/>');

//     return { contentHtml, mentions: Array.from(mentionedUserUids) };
// };

// // ====================================================================
// // 🔹 Composant principal Commentaire
// // ====================================================================

// interface CommentaireProps {
//     workspaceId?: string;
//     targetId?: string;
// }

// const DEFAULT_TARGET_ID = "page-commentaires-generale"; 
// const DEFAULT_WORKSPACE_ID = "ws-demo-01"; 

// const Commentaire: React.FC<CommentaireProps> = ({ 
//     workspaceId = DEFAULT_WORKSPACE_ID, 
//     targetId = DEFAULT_TARGET_ID 
// }) => {
    
//     const [isAuthReady, setIsAuthReady] = useState(false);
//     const [userId, setUserId] = useState<string | null>(null);
//     const [userName, setUserName] = useState<string>('Utilisateur Invité'); 
//     const [commentContent, setCommentContent] = useState('');
//     const [comments, setComments] = useState<Comment[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(''); // État d'erreur clair

//     // 🔹 1. Gestion de l'Authentification
//     useEffect(() => {
//         const unsubscribe = auth.onAuthStateChanged((user) => {
//             if (user) {
//                 // 💡 Log de débogage pour vérifier l'état d'authentification
//                 console.log("Connecté à Firebase, UID:", user.uid);
//                 setUserId(user.uid);
//                 const mockUser = findUserByUid(user.uid); // Utilisation de findUserByUid
//                 setUserName(mockUser ? mockUser.displayName : `Utilisateur-${user.uid.substring(0, 6)}`);
//             } else {
//                  setUserId(null);
//                  setUserName('Utilisateur Invité');
//                  console.log("Déconnecté de Firebase.");
//             }
//             setIsAuthReady(true);
//             setLoading(false);
//         });

//         return () => unsubscribe();
//     }, []);

//     // 🔹 2. Listener commentaires (inchangé)
//     useEffect(() => {
//         if (!isAuthReady) return;

//         const unsubscribe = getComments(targetId, workspaceId, (fetchedComments) => {
//             setComments(fetchedComments);
//         });

//         return () => unsubscribe();
//     }, [isAuthReady, targetId, workspaceId]); 


//     // 🔹 3. Ajouter un commentaire (Correction de robustesse)
//     const addComment = useCallback(async () => {
//         // 💡 Vérification de l'utilisateur en cours au moment de l'envoi
//         const currentUser = auth.currentUser; 

//         if (!commentContent.trim()) {
//             setError("Le commentaire est vide.");
//             return;
//         }

//         if (!currentUser) {
//             setError("Authentification requise. Le token est manquant.");
//             return;
//         }
        
//         setError(''); // Réinitialiser l'erreur avant l'envoi

//         const { contentHtml, mentions } = parseMentionsAndGenerateHtml(commentContent);
        
//         try {
//             await createComment(
//                 workspaceId, 
//                 targetId, 
//                 commentContent, // content_raw
//                 contentHtml,    // content_html
//                 mentions,       // mentions
//                 userName        // userName (nom de l'utilisateur affiché)
//             ); 
            
//             setCommentContent('');
//         } catch (e: any) {
//             // 💡 Afficher l'erreur détaillée dans l'UI et la console pour le débogage des règles Firestore.
//             const firebaseError = e.message || 'Erreur inconnue.';
//             console.error("Erreur ajout commentaire (Firestore/Auth):", e);
//             setError(`Échec: ${firebaseError.includes('permission-denied') ? 
//                 "Permission refusée (Règles Firestore)" : firebaseError}`);
//         }
//     }, [commentContent, workspaceId, targetId, userName]); // Dépendance userId retirée car on utilise auth.currentUser


//     if (loading) return <div className="p-10 text-center">Chargement...</div>;


//     // --- Rendu du composant ---

//     return (
//         <div className="flex min-h-screen bg-gray-100 justify-center">
//             <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden h-fit mt-8">
//                 <div className="p-6 bg-blue-600 text-white rounded-t-xl">
//                     <h1 className="text-xl font-bold">💬 Commentaires pour: {targetId}</h1>
//                 </div>

//                 {/* Section d'ajout de commentaire */}
//                 <div className="p-4 border-b border-gray-200">
//                     <textarea
//                         className="w-full p-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                         rows={3}
//                         placeholder={userId ? 
//                            `Ajoutez votre commentaire ici, ${userName}. Utilisez **gras**, *italique* ou @Mention.` :
//                            "Veuillez vous connecter pour laisser un commentaire."
//                         }
//                         value={commentContent}
//                         onChange={(e) => setCommentContent(e.target.value)}
//                         disabled={!userId || !isAuthReady} // Désactivé si l'auth n'est pas prêt ou userId est null
//                     />
//                     {error && <p className="text-red-500 text-sm mt-1 font-medium">{error}</p>}
//                     <button
//                         onClick={addComment}
//                         disabled={!commentContent.trim() || !userId || !isAuthReady}
//                         className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 font-semibold transition"
//                     >
//                         {userId ? "Poster le Commentaire" : "Authentification requise pour commenter"}
//                     </button>
//                 </div>

//                 {/* Liste des commentaires (utilisation de findUserByUid) */}
//                 <div className="p-4 space-y-4">
//                     {comments.length === 0 ? (
//                         <p className="text-gray-500 text-center italic p-4">Aucun commentaire pour l'instant.</p>
//                     ) : (
//                         comments.map((comment) => (
//                             <div key={comment.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm">
//                                 <div className="flex justify-between items-start mb-2">
//                                     <span className="font-bold text-gray-800">
//                                         {comment.userName || findUserByUid(comment.userId)?.displayName || 'Auteur Inconnu'}
//                                     </span>
//                                     <span className="text-xs text-gray-500">
//                                         {(comment.createdAt as any)?.toDate ? (comment.createdAt as any).toDate().toLocaleDateString('fr-FR', {
//                                             hour: '2-digit', minute: '2-digit'
//                                         }) : 'Date inconnue'}
//                                     </span>
//                                 </div>
//                                 <div 
//                                     className="text-gray-700 whitespace-pre-wrap break-words mt-1" 
//                                     dangerouslySetInnerHTML={{ __html: comment.content_html || comment.content_raw }} 
//                                 />
//                                 {comment.mentions && comment.mentions.length > 0 && (
//                                     <p className="text-xs text-blue-500 mt-2">
//                                         Mentions: {comment.mentions.map(uid => findUserByUid(uid)?.displayName || uid).join(', ')}
//                                     </p>
//                                 )}
//                             </div>
//                         ))
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Commentaire;


import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/Sidebar'; // Assurez-vous que le chemin est correct
import { auth, createComment, getComments, type Comment } from "../firebase/firebaseService"; 

// --- LOGIQUE DE PARSING ---
const MOCK_USERS = [
    { uid: 'YOUR_AUTH_UID_1', displayName: 'Jean.Dupont', profileUrl: '#profile-jean' },
    { uid: 'YOUR_AUTH_UID_2', displayName: 'Marie.Curie', profileUrl: '#profile-marie' },
    { uid: 'YOUR_AUTH_UID_3', displayName: 'Pierre.Smith', profileUrl: '#profile-pierre' },
];

const findUserByUid = (uid: string) => MOCK_USERS.find(u => u.uid === uid);
const findUserByDisplayName = (displayName: string) => MOCK_USERS.find(u => u.displayName.toLowerCase() === displayName.toLowerCase());

const parseMentionsAndGenerateHtml = (inputContent: string) => {
    const mentionRegex = /@([a-zA-Z0-9.]+)/g;
    const mentionedUserUids = new Set<string>(); 
    let contentHtml = inputContent;

    contentHtml = contentHtml.replace(mentionRegex, (match, displayName) => {
        const user = findUserByDisplayName(displayName);
        if (user) {
            mentionedUserUids.add(user.uid); 
            return `<a href="${user.profileUrl}" class="text-blue-600 font-semibold">@${user.displayName}</a>`;
        }
        return match;
    });

    contentHtml = contentHtml.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                             .replace(/\n/g, '<br/>');

    return { contentHtml, mentions: Array.from(mentionedUserUids) };
};

// --- COMPOSANT PRINCIPAL ---
interface CommentaireProps {
    workspaceId?: string;
    targetId?: string;
}

const Commentaire: React.FC<CommentaireProps> = ({ 
    workspaceId = "ws-demo-01", 
    targetId = "page-commentaires-generale" 
}) => {
    const [isAuthReady, setIsAuthReady] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const [userName, setUserName] = useState<string>('Utilisateur Invité'); 
    const [commentContent, setCommentContent] = useState('');
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (user) {
                setUserId(user.uid);
                const mockUser = findUserByUid(user.uid); 
                setUserName(mockUser ? mockUser.displayName : `Utilisateur-${user.uid.substring(0, 6)}`);
            } else {
                 setUserId(null);
                 setUserName('Utilisateur Invité');
            }
            setIsAuthReady(true);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!isAuthReady) return;
        const unsubscribe = getComments(targetId, workspaceId, (fetchedComments) => {
            setComments(fetchedComments);
        });
        return () => unsubscribe();
    }, [isAuthReady, targetId, workspaceId]); 

    const addComment = useCallback(async () => {
        const currentUser = auth.currentUser; 
        if (!commentContent.trim() || !currentUser) return;
        
        setError('');
        const { contentHtml, mentions } = parseMentionsAndGenerateHtml(commentContent);
        
        try {
            await createComment(workspaceId, targetId, commentContent, contentHtml, mentions, userName); 
            setCommentContent('');
        } catch (e: any) {
            setError("Erreur d'envoi...");
        }
    }, [commentContent, workspaceId, targetId, userName]);

    if (loading) return <div className="p-10 text-center text-gray-500 italic">Chargement du fil...</div>;

    return (
        /* 🟢 CONTENEUR FLEX : Aligne la Sidebar et le Main côte à côte */
        <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
            
            {/* 1. SIDEBAR (Fixe à gauche) */}
            <Sidebar onSelect={() => {}} onLogout={() => {}} />

            {/* 2. ZONE DE CONTENU (À droite, prend tout l'espace restant) */}
            <main className="flex-1 flex flex-col overflow-y-auto p-4 md:p-8">
                
                <div className="max-w-3xl mx-auto w-full">
                    {/* Header de la carte */}
                    <div className="bg-white rounded-t-2xl shadow-sm border-b p-6">
                        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            💬 Fil de discussion
                        </h1>
                        <p className="text-sm text-gray-500 italic">Cible: {targetId}</p>
                    </div>

                    {/* Zone de saisie */}
                    <div className="bg-white p-6 shadow-sm mb-6 border-b">
                        <textarea
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all resize-none"
                            rows={3}
                            placeholder={userId ? `Quoi de neuf, ${userName} ?` : "Connectez-vous pour commenter"}
                            value={commentContent}
                            onChange={(e) => setCommentContent(e.target.value)}
                            disabled={!userId}
                        />
                        <div className="flex justify-between items-center mt-3">
                            <span className="text-xs text-gray-400">Markdown supporté (**gras**)</span>
                            <button
                                onClick={addComment}
                                disabled={!commentContent.trim() || !userId}
                                className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
                            >
                                Publier
                            </button>
                        </div>
                        {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
                    </div>

                    {/* Liste des commentaires */}
                    <div className="space-y-4">
                        {comments.length === 0 ? (
                            <div className="text-center py-10 bg-white rounded-xl border-2 border-dashed">
                                <p className="text-gray-400">Aucun message pour le moment.</p>
                            </div>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="font-bold text-blue-700 text-sm">
                                            {comment.userName || 'Anonyme'}
                                        </span>
                                        <span className="text-[10px] text-gray-400 font-mono">
                                            {(comment.createdAt as any)?.toDate?.().toLocaleString() || 'À l\'instant'}
                                        </span>
                                    </div>
                                    <div 
                                        className="text-gray-700 text-sm leading-relaxed" 
                                        dangerouslySetInnerHTML={{ __html: comment.content_html || comment.content_raw }} 
                                    />
                                    {comment.mentions && comment.mentions.length > 0 && (
                                        <div className="mt-3 flex gap-2">
                                            {comment.mentions.map(uid => (
                                                <span key={uid} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md">
                                                    @{findUserByUid(uid)?.displayName || 'Utilisateur'}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Commentaire;

