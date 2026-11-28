// workspace.js
import { supabase } from './supabase.js'

async function checkUserSession() {
    const { data: { session }, error } = await supabase.auth.getSession()
    
    if (error || !session) {
        window.location.href = 'index.html'
    } else {
        console.log("Utilisateur connecté :", session.user.email)
    }
}

checkUserSession()
