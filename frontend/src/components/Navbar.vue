<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const token = ref(localStorage.getItem('token'))
const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

const refreshAuth = () => {
  token.value = localStorage.getItem('token')
  user.value = JSON.parse(localStorage.getItem('user') || 'null')
}

router.afterEach(() => {
  refreshAuth()
})

const isLoggedIn = () => {
  return !!token.value
}

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')

  refreshAuth()
  router.push('/login')
}
</script>

<template>
  <nav class="navbar">
    <div class="brand" @click="router.push('/')">
      Trombinoscope
    </div>

    <div class="links">
      <span v-if="isLoggedIn && user" class="user">
        Bonjour {{ user.fullName }}
      </span>

      <button v-if="route.path !== '/'" @click="router.push('/')">
        Accueil
      </button>

      <button v-if="!isLoggedIn && route.path !== '/login'" @click="router.push('/login')">
        Connexion
      </button>

      <button v-if="isLoggedIn && route.path !== '/admin'" @click="router.push('/admin')">
        Admin
      </button>

      <button v-if="isLoggedIn" class="logout" @click="logout">
        Déconnexion
      </button>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 32px;
  border-bottom: 1px solid #e5e5e5;
  background: white;
}

.brand {
  font-size: 22px;
  font-weight: 700;
  cursor: pointer;
}

.links {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user {
  color: #555;
  font-size: 14px;
}

button {
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

button:hover {
  background: #f5f5f5;
}

.logout {
  background: #e74c3c;
  color: white;
  border: none;
}

.logout:hover {
  background: #c0392b;
}
</style>