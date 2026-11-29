// workspace.js — Gestion de l'espace de travail, de la sécurité et de la déconnexion
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Vérification de la session active (Protection de la page app.html)
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error || !session) {
        // Utilisateur non connecté : redirection immédiate vers la page de connexion
        window.location.href = 'index.html';
        return;
    }

    // (Optionnel) Afficher l'e-mail ou les infos de l'utilisateur connecté dans l'interface
    const userEmail = session.user.email;
    console.log("Utilisateur connecté :", userEmail);

    // 2. Gestion de la déconnexion sécurisée
    // On cible le bouton ou l'élément de déconnexion dans la sidebar
    const logoutBtn = document.querySelector('.nav-item.logout');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            
            // Destruction réelle de la session côté Supabase
            const { error: signOutError } = await supabase.auth.signOut();
            
            if (signOutError) {
                console.error("Erreur lors de la déconnexion :", signOutError.message);
            }

            // Redirection vers l'accueil / page de connexion
            window.location.href = 'index.html';
        });
    }
});
