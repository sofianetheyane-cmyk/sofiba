// auth.js — Gestion de l'authentification et des retours d'erreurs
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // Appel de l'authentification Supabase
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) {
                // Gestion propre de l'erreur (affichage clair)
                alert("Erreur de connexion : " + error.message);
                return;
            }

            // Succès : Redirection vers l'espace de travail sécurisé
            if (data.session) {
                window.location.href = 'app.html';
            }
        });
    }
});
