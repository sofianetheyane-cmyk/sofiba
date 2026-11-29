// auth.js — Gestion de l'authentification (Connexion / Inscription) avec la modale
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('authForm');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');
    const authError = document.getElementById('authError');

    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            authError.style.display = 'none';

            const email = emailInput.value.trim();
            const password = passwordInput.value;
            
            // On récupère le mode actuel (connexion ou inscription) défini dans index.html
            const mode = window.getAuthMode ? window.getAuthMode() : 'login';

            let result;

            if (mode === 'signup') {
                // Inscription avec Supabase
                result = await supabase.auth.signUp({
                    email: email,
                    password: password,
                });
            } else {
                // Connexion avec Supabase
                result = await supabase.auth.signInWithPassword({
                    email: email,
                    password: password,
                });
            }

            if (result.error) {
                // Affichage propre de l'erreur dans l'encart rouge de la modale
                authError.textContent = "Erreur : " + result.error.message;
                authError.style.display = 'block';
                return;
            }

            // Si l'inscription réussit mais nécessite une confirmation par e-mail
            if (mode === 'signup' && !result.data.session) {
                alert("Compte créé avec succès ! Veuillez vérifier vos e-mails pour confirmer votre inscription avant de vous connecter.");
                document.getElementById('authModal').style.display = 'none';
                return;
            }

            // Succès : Redirection vers l'espace de travail sécurisé
            if (result.data.session) {
                window.location.href = 'app.html';
            }
        });
    }
});
