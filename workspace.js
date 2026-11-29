// workspace.js — Protection des routes et gestion de la session
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', async () => {
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error || !session) {
        window.location.href = 'index.html';
        return;
    }

    const logoutBtn = document.querySelector('.nav-item.logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            const { error: signOutError } = await supabase.auth.signOut();
            if (signOutError) {
                console.error("Erreur lors de la déconnexion :", signOutError.message);
            }
            window.location.href = 'index.html';
        });
    }
});
