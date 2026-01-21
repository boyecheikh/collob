// import axios from 'axios';

// export const useSendCredentialsEmail = async (email:string, noHashedPassword: string, fullname:string, userType:string, login_url:string, project_name:string) => {
//   let data = new FormData();
//   data.append('project_name', project_name);
//   data.append('email', email);
//   data.append('noHashedPassword', noHashedPassword);
//   data.append('userType', userType);
//   data.append('login_url', login_url);
//   data.append('fullname', fullname);

//   let request = await axios.post(`https://checker.techsol.sn/api/v1/app/postSendCredentials`, data);
//   request.then((response:any) => {
//     if(response.data.success){
//       alert("Les identifiants ont été envoyés avec succès.")
//     }else{
//       console.log('response', response.data);
//       alert("Oups! Une erreur est survenue lors de l'envoie des identifiants.")
//     }
//   }).catch((error:any) => {
//     console.log('error', error);
//     alert("Oups! Une erreur est survenue lors de l'envoie des identifiants.")
//   })
// }

import axios from 'axios';

export const useSendCredentialsEmail = async (
    email: string, 
    noHashedPassword: string, 
    fullname: string, 
    userType: string, 
    login_url: string, 
    project_name: string
) => {
    let data = new FormData();
    data.append('project_name', project_name);
    data.append('email', email);
    data.append('noHashedPassword', noHashedPassword);
    data.append('userType', userType);
    data.append('login_url', login_url);
    data.append('fullname', fullname);

    try {
        // CORRECTION MAJEURE: Nous attendons la réponse ici
        const response = await axios.post(`https://checker.techsol.sn/api/v1/app/postSendCredentials`, data);

        // 1. Vérification du succès renvoyé par le corps de l'API
        if(response.data.success){
            console.log("Les identifiants ont été envoyés avec succès.");
            return response.data; 
        } else {
            // Si l'appel HTTP a réussi (200) mais l'API a signalé un échec
            console.error('API Response Failure:', response.data);
            throw new Error(`Échec API: ${response.data.message || 'Raison inconnue.'}`); 
        }

    } catch (error: any) {
        // 2. Ce bloc attrape les erreurs réseau (pas de connexion) ou HTTP (4xx/5xx) ou l'erreur lancée juste au-dessus
        let errorMessage = "Oups! Une erreur est survenue lors de l'envoi des identifiants.";
        
        if (error.response) {
            // L'API a répondu avec un code d'erreur HTTP (ex: 400 Bad Request)
            errorMessage = `Erreur HTTP ${error.response.status}. Vérifiez les paramètres envoyés.`;
        } else if (error.message && error.message.startsWith('Échec API:')) {
             // C'est l'erreur que nous avons lancée plus haut
             errorMessage = error.message; 
        }
        
        console.error('Erreur finale catch:', errorMessage, error);
        // On relance l'erreur pour que le code dans Kanban.tsx puisse la gérer
        throw new Error(errorMessage);
    }
}