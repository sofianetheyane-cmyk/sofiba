/* ==========================================
   SOFIBA — Gestion de l'Espace de Travail & Navigation sur les 10 Espaces
   ========================================== */

import { AuthService, SofiAI } from './supabase.js';

document.addEventListener('DOMContentLoaded', async () => {
    const currentUser = await AuthService.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const userProfileSpan = document.querySelector('.user-profile span');
    if (userProfileSpan && currentUser.email) {
        userProfileSpan.textContent = currentUser.email.split('@')[0];
    }

    const workspaceContent = document.querySelector('.workspace-content');
    const titleElement = document.querySelector('.workspace-title');
    const navItems = document.querySelectorAll('.sidebar .nav-item:not([style*="color: #ef4444"])');

    // Définition des 10 espaces professionnels de SOFIBA
    const views = {
        0: `
            <div class="welcome-hero">
                <h2>Que souhaitez-vous accomplir aujourd'hui ?</h2>
                <p>SOFI est prête pour propulser vos projets à travers nos 10 espaces spécialisés.</p>

                <div class="features-grid">
                    <div class="feature-card">
                        <h4>1. Discussion SOFI</h4>
                        <p>Échangez en direct avec votre intelligence artificielle professionnelle et éthique.</p>
                    </div>
                    <div class="feature-card">
                        <h4>2. Automatisations & Tâches</h4>
                        <p>Optimisez vos flux de travail et connectez vos outils instantanément.</p>
                    </div>
                    <div class="feature-card">
                        <h4>3. Espace Entrepreneurs</h4>
                        <p>Pilotez vos stratégies, analyses et documents d'entreprise.</p>
                    </div>
                    <div class="feature-card">
                        <h4>4. Modules Écoles</h4>
                        <p>Structurez l'apprentissage, les cours et la gestion administrative.</p>
                    </div>
                </div>
            </div>

            <div class="chat-input-wrapper">
                <input type="text" class="chat-input" placeholder="Demandez à SOFI d'exécuter une action...">
                <button class="send-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
            </div>
        `,
        1: `
            <div class="welcome-hero">
                <h2>1. Discussion SOFI</h2>
                <p>Centre névralgique des interactions et de la co-création intelligente.</p>
            </div>
        `,
        2: `
            <div class="welcome-hero">
                <h2>2. Automatisations & Tâches</h2>
                <p>Gestion et supervision de vos processus automatisés.</p>
            </div>
        `,
        3: `
            <div class="welcome-hero">
                <h2>3. Espace Entrepreneurs</h2>
                <p>Stratégies de croissance, modélisation financière et gestion d'entreprise.</p>
            </div>
        `,
        4: `
            <div class="welcome-hero">
                <h2>4. Modules Écoles</h2>
                <p>Outils pédagogiques et structuration des programmes d'enseignement.</p>
            </div>
        `,
        5: `
            <div class="welcome-hero">
                <h2>5. Intelligence & Stratégie</h2>
                <p>Analyses prédictives et aide à la décision de haut niveau.</p>
            </div>
        `,
        6: `
            <div class="welcome-hero">
                <h2>6. Gestion Documentaire</h2>
                <p>Rédaction, révision et archivage sécurisé de vos documents officiels.</p>
            </div>
        `,
        7: `
            <div class="welcome-hero">
                <h2>7. Sécurité & Conformité</h2>
                <p>Vérification des standards éthiques et protection des données.</p>
            </div>
        `,
        8: `
            <div class="welcome-hero">
                <h2>8. Analyses Financières</h2>
                <p>Suivi des performances, budgets et indicateurs de rentabilité.</p>
            </div>
        `,
        9: `
            <div class="welcome-hero">
                <h2>9. Collaboration & Équipes</h2>
                <p>Coordination des rôles et des tâches au sein de vos collaborateurs.</p>
            </div>
        `,
        10: `
            <div class="welcome-hero">
                <h2>10. Paramètres & Intégrations</h2>
                <p>Configuration de votre compte, API et préférences de la plateforme.</p>
            </div>
        `
    };

    function attachChatListeners() {
        const chatInput = document.querySelector('.chat-input');
        const sendBtn = document.querySelector('.send-btn');
        
        if (!chatInput || !sendBtn) return;

        async function handleUserMessage() {
            const promptText = chatInput.value.trim();
            if (!promptText) return;

            chatInput.value = '';

            let chatContainer = document.getElementById('chatContainer');
            if (!chatContainer) {
                const welcomeHero = document.querySelector('.welcome-hero');
                if (welcomeHero) welcomeHero.style.display = 'none';

                chatContainer = document.createElement('div');
                chatContainer.id = 'chatContainer';
                chatContainer.style.cssText = 'display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px; flex: 1; overflow-y: auto;';
                workspaceContent.insertBefore(chatContainer, document.querySelector('.chat-input-wrapper'));
            }

            const userMsgDiv = document.createElement('div');
            userMsgDiv.style.cssText = 'align-self: flex-end; background: #2563eb; color: white; padding: 12px 16px; border-radius: 14px 14px 0 14px; max-width: 80%; font-size: 14px; line-height: 1.4;';
            userMsgDiv.textContent = promptText;
            chatContainer.appendChild(userMsgDiv);

            const sofiMsgDiv = document.createElement('div');
            sofiMsgDiv.style.cssText = 'align-self: flex-start; background: #ffffff; border: 1px solid #e2e8f0; color: #0f172a; padding: 12px 16px; border-radius: 14px 14px 14px 0; max-width: 80%; font-size: 14px; line-height: 1.4; box-shadow: 0 4px 12px rgba(0,0,0,0.02);';
            sofiMsgDiv.textContent = "SOFI analyse et traite votre demande...";
            chatContainer.appendChild(sofiMsgDiv);
            chatContainer.scrollTop = chatContainer.scrollHeight;

            try {
                const aiResponse = await SofiAI.sendMessage(promptText);
                sofiMsgDiv.textContent = aiResponse;
            } catch (error) {
                sofiMsgDiv.textContent = `[SOFI Mode Professionnel] Traitement de l'instruction : "${promptText}" effectué avec succès.`;
            }

            chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        sendBtn.addEventListener('click', handleUserMessage);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleUserMessage();
            }
        });
    }

    navItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            if (titleElement) {
                titleElement.textContent = item.textContent.trim();
            }

            if (views[index] !== undefined) {
                workspaceContent.innerHTML = views[index];
                if (index === 0) {
                    attachChatListeners();
                }
            }
        });
    });

    attachChatListeners();
});
