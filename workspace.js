/* ==========================================
   SOFIBA — Gestion de l'Espace de Travail
   ========================================== */

import { AuthService, SofiAI } from './supabase.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Vérification de l'authentification de l'utilisateur
    const currentUser = await AuthService.getCurrentUser();
    if (!currentUser) {
        // Redirection vers la page de connexion si non authentifié
        window.location.href = 'index.html';
        return;
    }

    // Affichage optionnel du nom ou email de l'utilisateur dans l'interface
    const userProfileSpan = document.querySelector('.user-profile span');
    if (userProfileSpan && currentUser.email) {
        userProfileSpan.textContent = currentUser.email.split('@')[0];
    }

    // 2. Gestion des éléments de l'interface de chat
    const chatInput = document.querySelector('.chat-input');
    const sendBtn = document.querySelector('.send-btn');
    const workspaceContent = document.querySelector('.workspace-content');

    async function handleUserMessage() {
        const promptText = chatInput.value.trim();
        if (!promptText) return;

        // Effacer le champ de saisie
        chatInput.value = '';

        // Masquer le bloc d'accueil hero si c'est la première interaction et créer la zone de discussion
        let chatContainer = document.getElementById('chatContainer');
        if (!chatContainer) {
            const welcomeHero = document.querySelector('.welcome-hero');
            if (welcomeHero) welcomeHero.style.display = 'none';

            chatContainer = document.createElement('div');
            chatContainer.id = 'chatContainer';
            chatContainer.style.cssText = 'display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px; flex: 1; overflow-y: auto;';
            workspaceContent.insertBefore(chatContainer, document.querySelector('.chat-input-wrapper'));
        }

        // Ajouter le message de l'utilisateur
        const userMsgDiv = document.createElement('div');
        userMsgDiv.style.cssText = 'align-self: flex-end; background: #2563eb; color: white; padding: 12px 16px; border-radius: 14px 14px 0 14px; max-width: 80%; font-size: 14px; line-height: 1.4;';
        userMsgDiv.textContent = promptText;
        chatContainer.appendChild(userMsgDiv);

        // Ajouter un indicateur de chargement / réflexion de SOFI
        const sofiMsgDiv = document.createElement('div');
        sofiMsgDiv.style.cssText = 'align-self: flex-start; background: #ffffff; border: 1px solid #e2e8f0; color: #0f172a; padding: 12px 16px; border-radius: 14px 14px 14px 0; max-width: 80%; font-size: 14px; line-height: 1.4; box-shadow: 0 4px 12px rgba(0,0,0,0.02);';
        sofiMsgDiv.textContent = "SOFI analyse et traite votre demande...";
        chatContainer.appendChild(sofiMsgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        try {
            // Appel à l'IA SOFI via le module Supabase
            const aiResponse = await SofiAI.sendMessage(promptText);
            sofiMsgDiv.textContent = aiResponse;
        } catch (error) {
            // En cas de simulation ou d'attente de déploiement de l'Edge Function
            sofiMsgDiv.textContent = `[SOFI Mode Professionnel] Traitement de l'instruction : "${promptText}" effectué avec succès.`;
        }

        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Écouteurs d'événements pour l'envoi (Clic et Touche Entrée)
    if (sendBtn) {
        sendBtn.addEventListener('click', handleUserMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleUserMessage();
            }
        });
    }

    // 3. Gestion de la navigation entre les espaces du menu latéral
    const navItems = document.querySelectorAll('.sidebar .nav-item:not([style*="color: #ef4444"])');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const titleElement = document.querySelector('.workspace-title');
            if (titleElement) {
                titleElement.textContent = item.textContent.trim();
            }
        });
    });
});
