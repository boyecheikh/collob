// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
 // "scripts": {
  //   "dev": "vite",
  //   "build": "tsc -b && vite build",
  //   "lint": "eslint .",
  //   "preview": "vite preview"
  // },

import { Routes, Route } from "react-router-dom"; // On garde Routes et Route
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Kanban from "./pages/Kanban"; 
import Notes from "./pages/Notes"; 
import Membre from "./pages/Membre";
import Notification from "./pages/Notification";
import Commentaire from './pages/Commentaire'


function App() {
  return (
    // 🔴 On retire le <BrowserRouter> car il est dans main.tsx
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/kanban" element={<Kanban />} />
      <Route path="/notes" element={<Notes />} />   
      <Route path="/members" element={<Membre />} />
      <Route path="/notifications" element={<Notification />} />
      <Route path="/comments" element={<Commentaire workspaceId="votre-id" targetId="votre-cible" />} />
    </Routes>
    
  );
}

export default App;
