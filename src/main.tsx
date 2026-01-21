// import React from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App";
// import { AuthProvider } from "./hooks/useAuth";
// import "./index.css";

// createRoot(document.getElementById("root")!).render(
//   <React.StrictMode>
//     <AuthProvider>
//       <App />
//     </AuthProvider>
//   </React.StrictMode>
// );

import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./hooks/useAuth";
import { WorkspaceProvider } from "./context/WorkspaceContext"; // <-- AJOUT CRITIQUE
import { BrowserRouter as Router } from 'react-router-dom'; // J'ajoute le Router, si ce n'est pas dans App.tsx
import "./index.css";

// Assurez-vous que l'élément racine existe
const container = document.getElementById("root");
if (!container) throw new Error("Root element not found");

createRoot(container).render(
  <React.StrictMode>
    {/* Le Router doit envelopper tout ce qui utilise les liens et les routes */}
    <Router> 
      <AuthProvider>
        {/* Le WorkspaceProvider est essentiel pour que Dashboard.tsx fonctionne */}
        <WorkspaceProvider> 
          <App />
        </WorkspaceProvider>
      </AuthProvider>
    </Router>
  </React.StrictMode>
);