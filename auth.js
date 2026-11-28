// auth.js
import { supabase } from './supabase.js'

const loginForm = document.getElementById('loginForm')
const emailInput = document.getElementById('emailInput')
const passwordInput = document.getElementById('passwordInput')

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault()

        const email = emailInput.value.trim()
        const password = passwordInput.value

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        })

        if (error) {
            alert(`Échec de la connexion : ${error.message}`)
            console.error("Erreur d'authentification :", error.message)
            return
        }

        if (data.session) {
            window.location.href = 'app.html'
        }
    })
}
