const SUPABASE_URL = 'https://urqvdxzwwjlvejaozepq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_UWquSdiM0Sr5kC84bcxBeg__ls3DNb0';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function toggleSidebar() {
    document.getElementById('appSidebar').classList.toggle('open');
}

function switchTab(tab) {
    const container = document.getElementById('chatContainer');
    const inputContainer = document.getElementById('inputContainer');
    
    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');

    if (tab === 'chat') {
        window.location.reload();
    } else if (tab === 'cahiers') {
        inputContainer.style.display = 'none';
        container.innerHTML = `
            <div style="max-width: 700px; width: 100%; text-align: left; padding: 20px;">
                <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 12px;">Mes Cahiers</h2>
                <p style="color: var(--text-muted); margin-bottom: 24px;">Retrouvez ici toutes vos notes de synthèse, cours et documents structurés par Habĩ.</p>
                <div style="background: var(--bg-secondary); border: 1px solid var(--border); padding: 20px; border-radius: 16px;">
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 8px;">📚 Espace de travail initial</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Aucun cahier pour le moment. Discutez avec Habĩ pour générer votre première synthèse !</p>
                </div>
            </div>
        `;
    } else if (tab === 'flow') {
        inputContainer.style.display = 'none';
        container.innerHTML = `
            <div style="max-width: 700px; width: 100%; text-align: left; padding: 20px;">
                <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 12px;">FLOW — Projets & Tâches</h2>
                <p style="color: var(--text-muted); margin-bottom: 24px;">Pilotez vos objectifs et suivez l'avancement de vos activités étape par étape.</p>
                <div style="background: var(--bg-secondary); border: 1px solid var(--border); padding: 20px; border-radius: 16px;">
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 8px;">⚡ Tableau de bord actif</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Prêt à organiser vos projets. Vos tâches validées apparaîtront ici.</p>
                </div>
            </div>
        `;
    }
    if (window.innerWidth <= 768) toggleSidebar();
}

function toggleTheme() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        html.classList.add('light');
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.remove('light');
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

if (localStorage.getItem('theme') === 'light') {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
}

async function checkAuth() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        const email = session.user.email || 'Sofiane';
        const name = email.split('@')[0];
        document.getElementById('welcomeTitle').innerText = `Comment ça va, ${name.charAt(0).toUpperCase() + name.slice(1)} ?`;
        document.getElementById('userAvatar').innerText = name.charAt(0).toUpperCase();
    }
}

async function loginWithGoogle() {
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin, queryParams: { prompt: 'select_account' } }
    });
    if (error) alert("Erreur : " + error.message);
}

async function logout() {
    if (confirm("Voulez-vous vous déconnecter ?")) {
        await supabaseClient.auth.signOut();
        window.location.reload();
    }
}

function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
}

function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

function handleFile(e) {
    const file = e.target.files[0];
    if (file) {
        const input = document.getElementById('chatInput');
        input.value += ` [Fichier joint : ${file.name}] `;
        autoResize(input);
    }
}

function toggleVoice() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert("La reconnaissance vocale n'est pas supportée par votre navigateur.");
        return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR';
    
    const micBtn = document.getElementById('micBtn');
    micBtn.classList.add('listening');

    recognition.onresult = (ev) => {
        const text = ev.results[0][0].transcript;
        const input = document.getElementById('chatInput');
        input.value += (input.value ? ' ' : '') + text;
        autoResize(input);
        micBtn.classList.remove('listening');
    };

    recognition.onerror = () => { micBtn.classList.remove('listening'); };
    recognition.onend = () => { micBtn.classList.remove('listening'); };

    recognition.start();
}

// =========================================================================
// MODULE UNIQUE DE L'INTELLIGENCE ARTIFICIELLE (ISOLÉ POUR L'API FUTURE)
// =========================================================================
async function appelerHabibiAI(promptUser) {
    // ÉTAPE ACTUELLE : Mode Simulation propre
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Habĩ analyse votre requête avec précision. Le système modulaire est parfaitement en place.");
        }, 600);
    });

    /* 
    // ÉTAPE FUTURE (Quand tu brancheras l'API réelle) :
    // Remplace simplement le code ci-dessus par l'appel à ton API ou ta Edge Function Supabase.
    */
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    const container = document.getElementById('chatContainer');
    const welcome = document.getElementById('welcomeWrapper');
    if (welcome) welcome.remove();

    let list = document.getElementById('messagesList');
    if (!list) {
        list = document.createElement('div');
        list.id = 'messagesList';
        list.className = 'messages-list';
        container.appendChild(list);
    }

    list.innerHTML += `<div class="message user">${escapeHtml(text)}</div>`;
    input.value = '';
    input.style.height = 'auto';
    container.scrollTop = container.scrollHeight;

    const reponseIA = await appelerHabibiAI(text);

    list.innerHTML += `<div class="message habibi">${escapeHtml(reponseIA)}</div>`;
    container.scrollTop = container.scrollHeight;
}

function resetChat() {
    window.location.reload();
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

window.onload = checkAuth;
          
