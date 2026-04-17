import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SUPABASE_URL = 'https://kzulergrtrbrtkytkhkm.supabase.co'   // paste yours here
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6dWxlcmdydHJicnRreXRraGttIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzOTAwNzIsImV4cCI6MjA5MTk2NjA3Mn0.igmNUEc0yUwHpSj9BOcukPyPOXe23ouUIixinQr1h70'      // paste yours here

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

async function signup() {
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value
  const { error } = await supabase.auth.signUp({ email, password })
  const msg = document.getElementById('msg')
  msg.style.color = error ? '#e74c3c' : '#3ecf8e'
  msg.textContent = error ? error.message : 'Check your email to confirm your account!'
}

async function login() {
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  const msg = document.getElementById('msg')
  if (error) {
    msg.textContent = error.message
  } else {
    msg.style.color = '#3ecf8e'
    msg.textContent = 'Logged in successfully!'
  }
}

document.getElementById('signupBtn')?.addEventListener('click', signup)
document.getElementById('loginBtn')?.addEventListener('click', login)