// auth.js — Gestion de l'authentification et des erreurs
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('authForm');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');
    const authError = document.getElementById('authError');

    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (authError) authError.style.display = 'none';

            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const mode = window.getAuthMode ? window.getAuthMode() : 'login';

            try {
                let result;

                if (mode === 'signup') {
                    result = await supabase.auth.signUp({ email, password });
                } else {
                    result = await supabase.auth.signInWithPassword({ email, password });
                }

                if (result.error) {
                    if (authError) {
                        authError.textContent = "Erreur : " + result.error.message;
                        authError.style.display = 'block';
                    }
                    return;
                }

                if (mode === 'signup' && !result.data.session) {
                    alert("Compte créé avec succès ! Veuillez vérifier vos e-mails pour confirmer votre inscription.");
                    const modal = document.getElementById('authModal');
                    if (modal) modal.style.display = 'none';
                    return;
                }

                const { data: { session } } = await supabase.auth.getSession();
                if (session) {
                    window.location.href = 'app.html';
                } else {
                    throw new Error("Impossible d'établir la session.");
                }
            } catch (err) {
                console.error("Erreur inattendue lors de l'authentification :", err);
                if (authError) {
                    authError.textContent = "Une erreur technique est survenue. Veuillez réessayer.";
                    authError.style.display = 'block';
                }
            }
        });
    }
});
