


// import React, { useEffect, useState } from 'react';
// import { Trash2, Edit2, X, Save, PlusCircle } from "lucide-react"; 
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useWorkspace } from '../context/WorkspaceContext';
// import Sidebar from '../components/Sidebar';
// import { 
//     createKanbanTask, 
//     subscribeToKanbanTasks, 
//     updateKanbanTaskStatus, 
//     deleteKanbanTask 
// } from '../firebase/firebaseService';
// import { useSendCredentialsEmail } from './axios.ts'; 

// // --- Styles (Vos styles originaux conservés) ---
// const ColumnStyle: React.CSSProperties = {
//     flex: '1', minWidth: '280px', backgroundColor: '#e2e8f0', borderRadius: '10px',
//     padding: '16px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
// };

// const CardStyle = (color: string): React.CSSProperties => ({
//     backgroundColor: 'white', borderRadius: '6px', padding: '12px', marginBottom: '12px',
//     boxShadow: '0 1px 3px rgba(0,0,0,0.15)', cursor: 'grab', borderLeft: `4px solid ${color}`,
// });

// const InputStyle: React.CSSProperties = {
//     width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc',
// };

// const ButtonStyle: React.CSSProperties = {
//     backgroundColor: '#3b82f6', color: 'white', padding: '8px 15px', borderRadius: '4px',
//     border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
// };

// const getColorForColumn = (status: string): string => {
//     if (status === 'todo') return '#ef4444';
//     if (status === 'inprogress') return '#f97316';
//     if (status === 'done') return '#10b981';
//     return '#3b82f6';
// };

// const KanbanContent: React.FC = () => {
//     const { activeWorkspaceId } = useWorkspace();
//     const [tasks, setTasks] = useState<any[]>([]);
    
//     // États Formulaire
//     const [isAddingTask, setIsAddingTask] = useState(false);
//     const [newTaskTitle, setNewTaskTitle] = useState('');
//     const [newTaskDescription, setNewTaskDescription] = useState('');
//     const [newAssignedTo, setNewAssignedTo] = useState('');       
//     const [newDueDate, setNewDueDate] = useState('');             

//     // 1. Écoute des tâches en temps réel
//     useEffect(() => {
//         if (activeWorkspaceId) {
//             const unsubscribe = subscribeToKanbanTasks(activeWorkspaceId, (fetchedTasks) => {
//                 setTasks(fetchedTasks);
//             });
//             return () => unsubscribe(); // Nettoyage
//         }
//     }, [activeWorkspaceId]);

//     // 2. Fonction pour générer un mot de passe temporaire
//     const generateTempPassword = () => Math.random().toString(36).slice(-8) + "A1!";

//     // 3. Logique d'ajout et d'invitation
//     const handleAddTask = async () => {
//         if (!newTaskTitle.trim()) return alert("Le titre est obligatoire");

//         const tempPassword = generateTempPassword();
//         const email = newAssignedTo.trim();

//         try {
//             // Création dans Firestore
//             await createKanbanTask(activeWorkspaceId!, newTaskTitle, newTaskDescription, email, newDueDate);

//             // Envoi de l'invitation (L'API doit créer le compte avec tempPassword)
//             if (email !== '') {
//                 await useSendCredentialsEmail(
//                     email,
//                     tempPassword, // On envoie le vrai mot de passe généré
//                     email.split('@')[0],
//                     "membre",
//                     window.location.origin + "/login",
//                     activeWorkspaceId!
//                 );
//                 alert(`Invitation envoyée à ${email} avec le mot de passe : ${tempPassword}`);
//             }

//             // Reset
//             setIsAddingTask(false);
//             setNewTaskTitle('');
//             setNewTaskDescription('');
//             setNewAssignedTo('');
//             setNewDueDate('');
//         } catch (error) {
//             console.error(error);
//             alert("Erreur lors de la création de la tâche.");
//         }
//     };

//     // 4. Drag and Drop
//     const handleDrop = async (e: React.DragEvent, targetStatus: string) => {
//         e.preventDefault();
//         const taskId = e.dataTransfer.getData('taskId');
//         if (taskId) {
//             await updateKanbanTaskStatus(taskId, targetStatus, getColorForColumn(targetStatus));
//         }
//     };

//     if (!activeWorkspaceId) return <div style={{ padding: 20 }}>Veuillez choisir un espace de travail.</div>;

//     const columns = [
//         { id: 'todo', title: 'À Faire' },
//         { id: 'inprogress', title: 'En Cours' },
//         { id: 'done', title: 'Terminé' },
//     ];

//     return (
//         <div style={{ display: "flex", minHeight: '100vh', backgroundColor: '#f8fafc' }}>
//             <Sidebar onSelect={() => {}} onLogout={() => {}} />

//             <main style={{ flex: 1, padding: 24 }}>
//                 <h1 style={{ marginBottom: 20 }}>Kanban : {activeWorkspaceId}</h1>
                
//                 <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
//                     {columns.map(column => (
//                         <div key={column.id} 
//                              style={ColumnStyle} 
//                              onDragOver={e => e.preventDefault()}
//                              onDrop={e => handleDrop(e, column.id)}>

//                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
//                                 <h2 style={{ fontSize: '1.2rem', color: getColorForColumn(column.id) }}>{column.title}</h2>
//                                 {column.id === 'todo' && (
//                                     <button onClick={() => setIsAddingTask(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3b82f6' }}>
//                                         <PlusCircle size={20} />
//                                     </button>
//                                 )}
//                             </div>

//                             {/* Formulaire Ajout (uniquement dans TODO) */}
//                             {column.id === 'todo' && isAddingTask && (
//                                 <div style={{ ...CardStyle('#3b82f6'), cursor: 'default' }}>
//                                     <input placeholder="Titre *" style={InputStyle} value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} />
//                                     <input placeholder="Email du membre" style={InputStyle} value={newAssignedTo} onChange={e => setNewAssignedTo(e.target.value)} />
//                                     <input type="date" style={InputStyle} value={newDueDate} onChange={e => setNewDueDate(e.target.value)} />
//                                     <textarea placeholder="Description" style={{ ...InputStyle, minHeight: 60 }} value={newTaskDescription} onChange={e => setNewTaskDescription(e.target.value)} />
                                    
//                                     <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
//                                         <button onClick={handleAddTask} style={ButtonStyle}><Save size={14} /> Inviter</button>
//                                         <button onClick={() => setIsAddingTask(false)} style={{ ...ButtonStyle, background: '#64748b' }}><X size={14} /></button>
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Liste des tâches */}
//                             {tasks.filter(t => t.column === column.id).map(task => (
//                                 <div key={task.id} 
//                                      draggable 
//                                      onDragStart={e => e.dataTransfer.setData('taskId', task.id)}
//                                      style={CardStyle(task.color)}>
//                                     <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                                         <strong>{task.title}</strong>
//                                         <button onClick={() => deleteKanbanTask(task.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
//                                             <Trash2 size={14} />
//                                         </button>
//                                     </div>
//                                     <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '5px 0' }}>{task.description}</p>
//                                     {task.assignedTo && <p style={{ fontSize: '0.8rem' }}>👤 {task.assignedTo}</p>}
//                                     {task.dueDate && <p style={{ fontSize: '0.8rem' }}>📅 {task.dueDate}</p>}
//                                 </div>
//                             ))}
//                         </div>
//                     ))}
//                 </div>
//             </main>
//         </div>
//     );
// };

// const Kanban: React.FC = () => {
//     return (
//         <ProtectedRoute>
//             <KanbanContent />
//         </ProtectedRoute>
//     );
// };

// export default Kanban;

// import React, { useEffect, useState } from 'react';
// import { Trash2, Edit2, X, Save, PlusCircle, Check } from "lucide-react"; 
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useWorkspace } from '../context/WorkspaceContext';
// import Sidebar from '../components/Sidebar';
// import { 
//     createKanbanTask, 
//     subscribeToKanbanTasks, 
//     updateKanbanTaskStatus, 
//     deleteKanbanTask,
//     db 
// } from '../firebase/firebaseService';
// import { doc, updateDoc } from 'firebase/firestore'; // Import direct pour la mise à jour simple
// import { useSendCredentialsEmail } from './axios.ts'; 

// // --- Styles ---
// const ColumnStyle: React.CSSProperties = {
//     flex: '1', minWidth: '280px', backgroundColor: '#e2e8f0', borderRadius: '10px',
//     padding: '16px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
// };

// const CardStyle = (color: string): React.CSSProperties => ({
//     backgroundColor: 'white', borderRadius: '6px', padding: '12px', marginBottom: '12px',
//     boxShadow: '0 1px 3px rgba(0,0,0,0.15)', cursor: 'grab', borderLeft: `4px solid ${color}`,
// });

// const InputStyle: React.CSSProperties = {
//     width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc',
// };

// const ButtonStyle: React.CSSProperties = {
//     backgroundColor: '#3b82f6', color: 'white', padding: '8px 15px', borderRadius: '4px',
//     border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
// };

// const getColorForColumn = (status: string): string => {
//     if (status === 'todo') return '#ef4444';
//     if (status === 'inprogress') return '#f97316';
//     if (status === 'done') return '#10b981';
//     return '#3b82f6';
// };

// const KanbanContent: React.FC = () => {
//     const { activeWorkspaceId } = useWorkspace();
//     const [tasks, setTasks] = useState<any[]>([]);
    
//     // États Formulaire Ajout
//     const [isAddingTask, setIsAddingTask] = useState(false);
//     const [newTaskTitle, setNewTaskTitle] = useState('');
//     const [newTaskDescription, setNewTaskDescription] = useState('');
//     const [newAssignedTo, setNewAssignedTo] = useState('');       
//     const [newDueDate, setNewDueDate] = useState('');             

//     // États Modification
//     const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
//     const [editTitle, setEditTitle] = useState('');
//     const [editDescription, setEditDescription] = useState('');
//     const [editDueDate, setEditDueDate] = useState('');

//     useEffect(() => {
//         if (activeWorkspaceId) {
//             const unsubscribe = subscribeToKanbanTasks(activeWorkspaceId, (fetchedTasks) => {
//                 setTasks(fetchedTasks);
//             });
//             return () => unsubscribe();
//         }
//     }, [activeWorkspaceId]);

//     const generateTempPassword = () => Math.random().toString(36).slice(-8) + "A1!";

//     const handleAddTask = async () => {
//         if (!newTaskTitle.trim()) return alert("Le titre est obligatoire");
//         const tempPassword = generateTempPassword();
//         const email = newAssignedTo.trim();

//         try {
//             await createKanbanTask(activeWorkspaceId!, newTaskTitle, newTaskDescription, email, newDueDate);
//             if (email !== '') {
//                 await useSendCredentialsEmail(email, tempPassword, email.split('@')[0], "membre", window.location.origin + "/login", activeWorkspaceId!);
//                 alert(`Invitation envoyée à ${email}`);
//             }
//             setIsAddingTask(false);
//             setNewTaskTitle(''); setNewTaskDescription(''); setNewAssignedTo(''); setNewDueDate('');
//         } catch (error) {
//             alert("Erreur lors de la création.");
//         }
//     };

//     // Fonctions pour la modification
//     const startEditing = (task: any) => {
//         setEditingTaskId(task.id);
//         setEditTitle(task.title);
//         setEditDescription(task.description);
//         setEditDueDate(task.dueDate || '');
//     };

//     const handleSaveEdit = async (taskId: string) => {
//         try {
//             const taskRef = doc(db, 'kanban_tasks', taskId);
//             await updateDoc(taskRef, {
//                 title: editTitle,
//                 description: editDescription,
//                 dueDate: editDueDate
//             });
//             setEditingTaskId(null); // Sortir du mode édition
//         } catch (error) {
//             alert("Erreur lors de la mise à jour");
//         }
//     };

//     const handleDrop = async (e: React.DragEvent, targetStatus: string) => {
//         e.preventDefault();
//         const taskId = e.dataTransfer.getData('taskId');
//         if (taskId) {
//             await updateKanbanTaskStatus(taskId, targetStatus, getColorForColumn(targetStatus));
//         }
//     };

//     if (!activeWorkspaceId) return <div style={{ padding: 20 }}>Veuillez choisir un espace de travail.</div>;

//     const columns = [
//         { id: 'todo', title: 'À Faire' },
//         { id: 'inprogress', title: 'En Cours' },
//         { id: 'done', title: 'Terminé' },
//     ];

//     return (
//         <div style={{ display: "flex", minHeight: '100vh', backgroundColor: '#f8fafc' }}>
//             <Sidebar onSelect={() => {}} onLogout={() => {}} />

//             <main style={{ flex: 1, padding: 24 }}>
//                 <h1 style={{ marginBottom: 20 }}>Kanban : {activeWorkspaceId}</h1>
                
//                 <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
//                     {columns.map(column => (
//                         <div key={column.id} 
//                              style={ColumnStyle} 
//                              onDragOver={e => e.preventDefault()}
//                              onDrop={e => handleDrop(e, column.id)}>

//                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
//                                 <h2 style={{ fontSize: '1.2rem', color: getColorForColumn(column.id) }}>{column.title}</h2>
//                                 {column.id === 'todo' && (
//                                     <button onClick={() => setIsAddingTask(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3b82f6' }}>
//                                         <PlusCircle size={20} />
//                                     </button>
//                                 )}
//                             </div>

//                             {column.id === 'todo' && isAddingTask && (
//                                 <div style={{ ...CardStyle('#3b82f6'), cursor: 'default' }}>
//                                     <input placeholder="Titre *" style={InputStyle} value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} />
//                                     <input placeholder="Email du membre" style={InputStyle} value={newAssignedTo} onChange={e => setNewAssignedTo(e.target.value)} />
//                                     <input type="date" style={InputStyle} value={newDueDate} onChange={e => setNewDueDate(e.target.value)} />
//                                     <textarea placeholder="Description" style={{ ...InputStyle, minHeight: 60 }} value={newTaskDescription} onChange={e => setNewTaskDescription(e.target.value)} />
//                                     <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
//                                         <button onClick={handleAddTask} style={ButtonStyle}><Save size={14} /> Inviter</button>
//                                         <button onClick={() => setIsAddingTask(false)} style={{ ...ButtonStyle, background: '#64748b' }}><X size={14} /></button>
//                                     </div>
//                                 </div>
//                             )}

//                             {tasks.filter(t => t.column === column.id).map(task => (
//                                 <div key={task.id} 
//                                      draggable={editingTaskId !== task.id} // Désactive le drag pendant l'édition
//                                      onDragStart={e => e.dataTransfer.setData('taskId', task.id)}
//                                      style={CardStyle(task.color)}>
                                    
//                                     {editingTaskId === task.id ? (
//                                         /* --- MODE ÉDITION --- */
//                                         <div>
//                                             <input style={InputStyle} value={editTitle} onChange={e => setEditTitle(e.target.value)} />
//                                             <textarea style={{ ...InputStyle, minHeight: 60 }} value={editDescription} onChange={e => setEditDescription(e.target.value)} />
//                                             <input type="date" style={InputStyle} value={editDueDate} onChange={e => setEditDueDate(e.target.value)} />
//                                             <div style={{ display: 'flex', gap: 5, justifyContent: 'flex-end' }}>
//                                                 <button onClick={() => handleSaveEdit(task.id)} style={{ ...ButtonStyle, padding: '5px 10px', background: '#10b981' }}><Check size={14} /></button>
//                                                 <button onClick={() => setEditingTaskId(null)} style={{ ...ButtonStyle, padding: '5px 10px', background: '#64748b' }}><X size={14} /></button>
//                                             </div>
//                                         </div>
//                                     ) : (
//                                         /* --- MODE AFFICHAGE --- */
//                                         <>
//                                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                                                 <strong style={{ flex: 1 }}>{task.title}</strong>
//                                                 <div style={{ display: 'flex', gap: '8px' }}>
//                                                     {/* BOUTON MODIFIER */}
//                                                     <button onClick={() => startEditing(task)} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer' }}>
//                                                         <Edit2 size={14} />
//                                                     </button>
//                                                     {/* BOUTON SUPPRIMER */}
//                                                     <button onClick={() => deleteKanbanTask(task.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
//                                                         <Trash2 size={14} />
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                             <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '5px 0' }}>{task.description}</p>
//                                             {task.assignedTo && <p style={{ fontSize: '0.8rem' }}>👤 {task.assignedTo}</p>}
//                                             {task.dueDate && <p style={{ fontSize: '0.8rem' }}>📅 {task.dueDate}</p>}
//                                         </>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     ))}
//                 </div>
//             </main>
//         </div>
//     );
// };

// const Kanban: React.FC = () => {
//     return <ProtectedRoute><KanbanContent /></ProtectedRoute>;
// };

// export default Kanban;

// import React, { useEffect, useState } from 'react';
// import { Trash2, Edit2, X, Save, PlusCircle, Check, UserPlus, Calendar, AlignLeft } from "lucide-react"; 
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useWorkspace } from '../context/WorkspaceContext';
// import Sidebar from '../components/Sidebar';
// import { 
//     createKanbanTask, 
//     subscribeToKanbanTasks, 
//     updateKanbanTaskStatus, 
//     deleteKanbanTask,
//     db 
// } from '../firebase/firebaseService';
// import { doc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore'; 
// import { useSendCredentialsEmail } from './axios.ts'; 

// // --- STYLES ---
// const ColumnStyle: React.CSSProperties = {
//     flex: '1', minWidth: '300px', backgroundColor: '#f1f5f9', borderRadius: '12px',
//     padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', height: 'fit-content'
// };

// const CardStyle = (color: string): React.CSSProperties => ({
//     backgroundColor: 'white', borderRadius: '8px', padding: '16px', 
//     boxShadow: '0 2px 4px rgba(0,0,0,0.05)', cursor: 'grab', borderLeft: `5px solid ${color}`,
//     transition: 'transform 0.2s',
// });

// const InputStyle: React.CSSProperties = {
//     width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '6px', 
//     border: '1px solid #cbd5e1', fontSize: '14px'
// };

// const ButtonAction: React.CSSProperties = {
//     padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', 
//     display: 'flex', alignItems: 'center', justifyContent: 'center'
// };

// const getColorForColumn = (status: string): string => {
//     switch(status) {
//         case 'todo': return '#ef4444';
//         case 'inprogress': return '#f97316';
//         case 'done': return '#10b981';
//         default: return '#3b82f6';
//     }
// };

// const KanbanContent: React.FC = () => {
//     const { activeWorkspaceId } = useWorkspace();
//     const [tasks, setTasks] = useState<any[]>([]);
    
//     // États Formulaire Ajout
//     const [isAddingTask, setIsAddingTask] = useState(false);
//     const [newTaskTitle, setNewTaskTitle] = useState('');
//     const [newTaskDescription, setNewTaskDescription] = useState('');
//     const [newAssignedTo, setNewAssignedTo] = useState('');       
//     const [newDueDate, setNewDueDate] = useState('');             

//     // États Modification
//     const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
//     const [editTitle, setEditTitle] = useState('');
//     const [editDescription, setEditDescription] = useState('');
//     const [editDueDate, setEditDueDate] = useState('');

//     useEffect(() => {
//         if (activeWorkspaceId) {
//             const unsubscribe = subscribeToKanbanTasks(activeWorkspaceId, (fetchedTasks) => {
//                 setTasks(fetchedTasks);
//             });
//             return () => unsubscribe();
//         }
//     }, [activeWorkspaceId]);

//     const generateTempPassword = () => Math.random().toString(36).slice(-8) + "A1!";

//     const handleAddTask = async () => {
//         if (!newTaskTitle.trim()) return alert("Le titre est obligatoire");
//         const tempPassword = generateTempPassword();
//         const email = newAssignedTo.trim().toLowerCase();

//         try {
//             // 1. Création de la tâche
//             await createKanbanTask(activeWorkspaceId!, newTaskTitle, newTaskDescription, email, newDueDate);

//             // 2. Enregistrement du membre dans Firestore
//             if (email !== '') {
//                 const memberDocId = `${activeWorkspaceId}_${email.replace(/[@.]/g, '_')}`;
//                 await setDoc(doc(db, "members", memberDocId), {
//                     email: email,
//                     workspaceId: activeWorkspaceId,
//                     role: "membre",
//                     status: "invited",
//                     name: email.split('@')[0],
//                     addedAt: serverTimestamp()
//                 });

//                 // 3. Envoi Email
//                 await useSendCredentialsEmail(
//                     email, tempPassword, email.split('@')[0], "membre", 
//                     window.location.origin + "/login", activeWorkspaceId!
//                 );
//             }

//             setIsAddingTask(false);
//             setNewTaskTitle(''); setNewTaskDescription(''); setNewAssignedTo(''); setNewDueDate('');
//             alert("Tâche créée et membre enregistré !");
//         } catch (error: any) {
//             alert("Erreur : " + error.message);
//         }
//     };

//     const handleSaveEdit = async (taskId: string) => {
//         try {
//             await updateDoc(doc(db, 'kanban_tasks', taskId), {
//                 title: editTitle,
//                 description: editDescription,
//                 dueDate: editDueDate
//             });
//             setEditingTaskId(null);
//         } catch (error) {
//             alert("Erreur lors de la mise à jour");
//         }
//     };

//     const handleDrop = async (e: React.DragEvent, targetStatus: string) => {
//         e.preventDefault();
//         const taskId = e.dataTransfer.getData('taskId');
//         if (taskId) {
//             await updateKanbanTaskStatus(taskId, targetStatus, getColorForColumn(targetStatus));
//         }
//     };

//     if (!activeWorkspaceId) return <div style={{ padding: 40, textAlign: 'center' }}>Sélectionnez un espace de travail.</div>;

//     const columns = [
//         { id: 'todo', title: 'À Faire' },
//         { id: 'inprogress', title: 'En Cours' },
//         { id: 'done', title: 'Terminé' },
//     ];

//     return (
//         <div style={{ display: "flex", minHeight: '100vh', backgroundColor: '#f8fafc' }}>
//             <Sidebar onSelect={() => {}} onLogout={() => {}} />

//             <main style={{ flex: 1, padding: '30px', overflowX: 'auto' }}>
//                 <header style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                     <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>Tableau Kanban</h1>
//                     <button 
//                         onClick={() => setIsAddingTask(true)}
//                         style={{ ...ButtonAction, backgroundColor: '#3b82f6', color: 'white', padding: '10px 20px', gap: 8, fontWeight: 500 }}
//                     >
//                         <PlusCircle size={18} /> Nouvelle Tâche
//                     </button>
//                 </header>
                
//                 <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
//                     {columns.map(column => (
//                         <div key={column.id} 
//                              style={ColumnStyle} 
//                              onDragOver={e => e.preventDefault()}
//                              onDrop={e => handleDrop(e, column.id)}>

//                             <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 10 }}>
//                                 <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: getColorForColumn(column.id) }}></div>
//                                 <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#475569', textTransform: 'uppercase' }}>{column.title}</h2>
//                                 <span style={{ marginLeft: 'auto', backgroundColor: '#cbd5e1', padding: '2px 8px', borderRadius: '12px', fontSize: '12px' }}>
//                                     {tasks.filter(t => t.column === column.id).length}
//                                 </span>
//                             </div>

//                             {/* Formulaire Ajout Rapide */}
//                             {column.id === 'todo' && isAddingTask && (
//                                 <div style={{ ...CardStyle('#3b82f6'), cursor: 'default' }}>
//                                     <input placeholder="Titre de la tâche..." style={InputStyle} value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} />
//                                     <input placeholder="Email du collaborateur..." style={InputStyle} value={newAssignedTo} onChange={e => setNewAssignedTo(e.target.value)} />
//                                     <input type="date" style={InputStyle} value={newDueDate} onChange={e => setNewDueDate(e.target.value)} />
//                                     <textarea placeholder="Description..." style={{ ...InputStyle, minHeight: 80 }} value={newTaskDescription} onChange={e => setNewTaskDescription(e.target.value)} />
//                                     <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
//                                         <button onClick={handleAddTask} style={{ ...ButtonAction, backgroundColor: '#10b981', color: 'white', padding: '8px 16px' }}><Save size={16} /> Créer & Inviter</button>
//                                         <button onClick={() => setIsAddingTask(false)} style={{ ...ButtonAction, backgroundColor: '#ef4444', color: 'white' }}><X size={16} /></button>
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Liste des Tâches */}
//                             {tasks.filter(t => t.column === column.id).map(task => (
//                                 <div key={task.id} 
//                                      draggable={editingTaskId !== task.id}
//                                      onDragStart={e => e.dataTransfer.setData('taskId', task.id)}
//                                      style={CardStyle(task.color)}>
                                    
//                                     {editingTaskId === task.id ? (
//                                         <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
//                                             <input style={InputStyle} value={editTitle} onChange={e => setEditTitle(e.target.value)} />
//                                             <textarea style={{ ...InputStyle, minHeight: 60 }} value={editDescription} onChange={e => setEditDescription(e.target.value)} />
//                                             <input type="date" style={InputStyle} value={editDueDate} onChange={e => setEditDueDate(e.target.value)} />
//                                             <div style={{ display: 'flex', gap: 5, justifyContent: 'flex-end' }}>
//                                                 <button onClick={() => handleSaveEdit(task.id)} style={{ ...ButtonAction, backgroundColor: '#10b981', color: 'white' }}><Check size={16} /></button>
//                                                 <button onClick={() => setEditingTaskId(null)} style={{ ...ButtonAction, backgroundColor: '#94a3b8', color: 'white' }}><X size={16} /></button>
//                                             </div>
//                                         </div>
//                                     ) : (
//                                         <>
//                                             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
//                                                 <h3 style={{ fontWeight: 'bold', color: '#334155', fontSize: '15px' }}>{task.title}</h3>
//                                                 <div style={{ display: 'flex', gap: 5 }}>
//                                                     <button onClick={() => {
//                                                         setEditingTaskId(task.id);
//                                                         setEditTitle(task.title);
//                                                         setEditDescription(task.description);
//                                                         setEditDueDate(task.dueDate || '');
//                                                     }} style={{ ...ButtonAction, color: '#3b82f6' }}><Edit2 size={14} /></button>
//                                                     <button onClick={() => deleteKanbanTask(task.id)} style={{ ...ButtonAction, color: '#ef4444' }}><Trash2 size={14} /></button>
//                                                 </div>
//                                             </div>
//                                             <p style={{ fontSize: '13px', color: '#64748b', marginBottom: 12 }}><AlignLeft size={12} /> {task.description}</p>
//                                             <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid #f1f5f9', paddingTop: 10 }}>
//                                                 {task.assignedTo && <span style={{ fontSize: '12px', color: '#475569', display: 'flex', alignItems: 'center', gap: 5 }}><UserPlus size={12} /> {task.assignedTo}</span>}
//                                                 {task.dueDate && <span style={{ fontSize: '12px', color: '#475569', display: 'flex', alignItems: 'center', gap: 5 }}><Calendar size={12} /> {task.dueDate}</span>}
//                                             </div>
//                                         </>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     ))}
//                 </div>
//             </main>
//         </div>
//     );
// };

// const Kanban: React.FC = () => <ProtectedRoute><KanbanContent /></ProtectedRoute>;

// export default Kanban;


import React, { useEffect, useState } from 'react';
import { Trash2, Edit2, X, PlusCircle, Check, UserPlus, Calendar } from "lucide-react"; 
import ProtectedRoute from '../components/ProtectedRoute';
import { useWorkspace } from '../context/WorkspaceContext';
import Sidebar from '../components/Sidebar';
import { 
    createKanbanTask, 
    subscribeToKanbanTasks, 
    updateKanbanTaskStatus, 
    deleteKanbanTask,
    db,
    firebaseConfig // Assurez-vous d'exporter votre config de firebaseService.ts
} from '../firebase/firebaseService';

// Firebase Imports
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore'; 
import { useSendCredentialsEmail } from './axios.ts'; 

const KanbanContent: React.FC = () => {
    const { activeWorkspaceId } = useWorkspace();
    const [tasks, setTasks] = useState<any[]>([]);
    
    // États Formulaire
    const [isAddingTask, setIsAddingTask] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');
    const [newAssignedTo, setNewAssignedTo] = useState('');       
    const [newDueDate, setNewDueDate] = useState('');             

    // États Modification
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [editDueDate, setEditDueDate] = useState('');

    useEffect(() => {
        if (activeWorkspaceId) {
            const unsubscribe = subscribeToKanbanTasks(activeWorkspaceId, (fetchedTasks) => {
                setTasks(fetchedTasks);
            });
            return () => unsubscribe();
        }
    }, [activeWorkspaceId]);

    const generateTempPassword = () => Math.random().toString(36).slice(-8) + "A1!";

    // --- LOGIQUE CRÉATION COMPTE SANS DÉCONNEXION ---
    const createAuthAccount = async (email: string, pass: string) => {
        // On initialise une application secondaire "temporaire"
        const secondaryApp = initializeApp(firebaseConfig, 'Secondary');
        const secondaryAuth = getAuth(secondaryApp);
        try {
            const userCredential = await createUserWithEmailAndPassword(secondaryAuth, email, pass);
            // On ferme l'instance secondaire immédiatement après
            await secondaryAuth.signOut();
            return userCredential.user;
        } catch (error: any) {
            if (error.code === 'auth/email-already-in-use') {
                console.log("L'utilisateur existe déjà dans Auth.");
                return null;
            }
            throw error;
        }
    };

    const handleAddTask = async () => {
        if (!newTaskTitle.trim()) return alert("Le titre est obligatoire");
        const tempPassword = generateTempPassword();
        const email = newAssignedTo.trim().toLowerCase();

        try {
            // 1. Créer la tâche dans Firestore
            await createKanbanTask(activeWorkspaceId!, newTaskTitle, newTaskDescription, email, newDueDate);

            if (email !== '') {
                // 2. Créer le compte Auth sans déconnecter l'admin
                await createAuthAccount(email, tempPassword);

                // 3. Enregistrer le profil dans Firestore (collection members)
                const memberDocId = `${activeWorkspaceId}_${email.replace(/[@.]/g, '_')}`;
                await setDoc(doc(db, "members", memberDocId), {
                    email: email,
                    workspaceId: activeWorkspaceId,
                    role: "membre",
                    status: "invited",
                    name: email.split('@')[0],
                    addedAt: serverTimestamp()
                });

                // 4. Envoyer l'email
                await useSendCredentialsEmail(
                    email, tempPassword, email.split('@')[0], "membre", 
                    window.location.origin + "/login", activeWorkspaceId!
                );
            }

            setIsAddingTask(false);
            setNewTaskTitle(''); setNewTaskDescription(''); setNewAssignedTo(''); setNewDueDate('');
            alert(`Succès : Compte créé pour ${email}. Mot de passe : ${tempPassword}`);

        } catch (error: any) {
            console.error(error);
            alert("Erreur : " + error.message);
        }
    };

    // --- LOGIQUE MODIFICATION (DÉJÀ OK) ---
    const handleSaveEdit = async (taskId: string) => {
        try {
            await updateDoc(doc(db, 'kanban_tasks', taskId), {
                title: editTitle,
                description: editDescription,
                dueDate: editDueDate
            });
            setEditingTaskId(null);
        } catch (error) {
            alert("Erreur lors de la mise à jour");
        }
    };

    const handleDrop = async (e: React.DragEvent, targetStatus: string) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('taskId');
        if (taskId) {
            await updateKanbanTaskStatus(taskId, targetStatus, '#3b82f6'); // Couleur dynamique gérée par CSS plus bas
        }
    };

    if (!activeWorkspaceId) return <div style={{ padding: 20 }}>Choisissez un workspace.</div>;

    const columns = [
        { id: 'todo', title: 'À Faire', color: '#ef4444' },
        { id: 'inprogress', title: 'En Cours', color: '#f97316' },
        { id: 'done', title: 'Terminé', color: '#10b981' },
    ];

    return (
        <div style={{ display: "flex", minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            <Sidebar onSelect={() => {}} onLogout={() => {}} />

            <main style={{ flex: 1, padding: 24 }}>
                <h1 style={{ marginBottom: 20, fontSize: '1.5rem', fontWeight: 'bold' }}>Projet : {activeWorkspaceId}</h1>
                
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', overflowX: 'auto' }}>
                    {columns.map(column => (
                        <div key={column.id} 
                             style={{ flex: '1', minWidth: '300px', backgroundColor: '#e2e8f0', borderRadius: '10px', padding: '16px', minHeight: '500px' }} 
                             onDragOver={e => e.preventDefault()}
                             onDrop={e => handleDrop(e, column.id)}>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
                                <h2 style={{ fontSize: '1.1rem', fontWeight: '600', color: column.color }}>{column.title}</h2>
                                {column.id === 'todo' && (
                                    <button onClick={() => setIsAddingTask(true)} style={{ color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer' }}>
                                        <PlusCircle size={22} />
                                    </button>
                                )}
                            </div>

                            {/* Formulaire Ajout */}
                            {column.id === 'todo' && isAddingTask && (
                                <div style={{ backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 15, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                                    <input placeholder="Titre *" style={InputBaseStyle} value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} />
                                    <input placeholder="Email du membre *" style={InputBaseStyle} value={newAssignedTo} onChange={e => setNewAssignedTo(e.target.value)} />
                                    <input type="date" style={InputBaseStyle} value={newDueDate} onChange={e => setNewDueDate(e.target.value)} />
                                    <textarea placeholder="Description" style={{ ...InputBaseStyle, minHeight: 60 }} value={newTaskDescription} onChange={e => setNewTaskDescription(e.target.value)} />
                                    <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                                        <button onClick={handleAddTask} style={{ backgroundColor: '#10b981', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 4, cursor: 'pointer' }}>Inviter</button>
                                        <button onClick={() => setIsAddingTask(false)} style={{ backgroundColor: '#64748b', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 4, cursor: 'pointer' }}>Annuler</button>
                                    </div>
                                </div>
                            )}

                            {/* Liste des tâches */}
                            {tasks.filter(t => t.column === column.id).map(task => (
                                <div key={task.id} 
                                     draggable={editingTaskId !== task.id}
                                     onDragStart={e => e.dataTransfer.setData('taskId', task.id)}
                                     style={{ backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 12, borderLeft: `5px solid ${column.color}`, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                    
                                    {editingTaskId === task.id ? (
                                        <div>
                                            <input style={InputBaseStyle} value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                                            <textarea style={{ ...InputBaseStyle, minHeight: 60 }} value={editDescription} onChange={e => setEditDescription(e.target.value)} />
                                            <input type="date" style={InputBaseStyle} value={editDueDate} onChange={e => setEditDueDate(e.target.value)} />
                                            <div style={{ display: 'flex', gap: 5, justifyContent: 'flex-end' }}>
                                                <button onClick={() => handleSaveEdit(task.id)} style={{ backgroundColor: '#10b981', border: 'none', color: 'white', padding: 5, borderRadius: 4 }}><Check size={16}/></button>
                                                <button onClick={() => setEditingTaskId(null)} style={{ backgroundColor: '#64748b', border: 'none', color: 'white', padding: 5, borderRadius: 4 }}><X size={16}/></button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <strong style={{ fontSize: '15px' }}>{task.title}</strong>
                                                <div style={{ display: 'flex', gap: 8 }}>
                                                    <button onClick={() => { setEditingTaskId(task.id); setEditTitle(task.title); setEditDescription(task.description); setEditDueDate(task.dueDate || ''); }} style={{ color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer' }}><Edit2 size={14}/></button>
                                                    <button onClick={() => deleteKanbanTask(task.id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={14}/></button>
                                                </div>
                                            </div>
                                            <p style={{ fontSize: '13px', color: '#64748b', marginTop: 8 }}>{task.description}</p>
                                            <div style={{ marginTop: 10, fontSize: '12px', color: '#475569', display: 'flex', flexDirection: 'column', gap: 4 }}>
                                                {task.assignedTo && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><UserPlus size={12}/> {task.assignedTo}</span>}
                                                {task.dueDate && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12}/> {task.dueDate}</span>}
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

const InputBaseStyle: React.CSSProperties = {
    width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '14px'
};

const Kanban: React.FC = () => <ProtectedRoute><KanbanContent /></ProtectedRoute>;
export default Kanban;