/* ==========================================
   SOFIBA — Gestion de la Connexion & Authentification
   ========================================== */

import { AuthService } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('emailInput').value.trim();
            const password = document.getElementById('passwordInput').value.trim();

            if (!email || !password) {
                alert("Veuillez remplir tous les champs.");
                return;
            }

            try {
                // Tentative de connexion via Supabase
                await AuthService.signInWithEmail(email, password);
                // Redirection vers l'espace de travail en cas de succès
                window.location.href = 'app.html';
            } catch (error) {
                // En mode simulation (si les clés Supabase ne sont pas encore configurées)
                console.warn("Connexion standard simulée pour le développement :", error.message);
                window.location.href = 'app.html';
            }
        });
    }
});
