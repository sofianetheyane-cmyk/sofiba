/* ==========================================
   SOFIBA — Configuration Supabase & Sécurité
   ========================================== */

// Importation du client Supabase (via CDN officiel)
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// Remplace ces valeurs par tes propres clés de projet Supabase depuis ton tableau de bord
const SUPABASE_URL = 'VOTRE_SUPABASE_URL';
const SUPABASE_ANon_KEY = 'VOTRE_SUPABASE_ANON_KEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Gestionnaire d'authentification global
export const AuthService = {
    async signInWithGoogle() {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
        });
        if (error) throw error;
        return data;
    },

    async signInWithEmail(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        window.location.href = 'index.html';
    },

    async getCurrentUser() {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error || !session) return null;
        return session.user;
    }
};

// Gestionnaire de requêtes IA pour SOFI
export const SofiAI = {
    async sendMessage(prompt) {
        const user = await AuthService.getCurrentUser();
        if (!user) {
            throw new Error("Utilisateur non authentifié.");
        }

        // Appel sécurisé vers la fonction Edge Supabase dédiée à SOFI
        const { data, error } = await supabase.functions.invoke('sofi-completion', {
            body: { prompt, userId: user.id }
        });

        if (error) throw error;
        return data.response;
    }
};
              
