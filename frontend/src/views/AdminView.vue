<script setup>
import { ref, onMounted } from 'vue'

const people = ref([])
const editingId = ref(null)
const success = ref(false)
const selectedPhoto = ref(null)

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  role: '',
  class_name: '',
  photo: null,
}

const form = ref({ ...emptyForm })

const getAuthHeaders = () => {
  const token = localStorage.getItem('token')

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

const getToken = () => {
  return localStorage.getItem('token')
}

const handlePhotoChange = (event) => {
  selectedPhoto.value = event.target.files[0]
}

const uploadPhoto = async (personId) => {
  if (!selectedPhoto.value) {
    return
  }

  const formData = new FormData()
  formData.append('photo', selectedPhoto.value)

  await fetch(`http://localhost:3333/people/${personId}/photo`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  })

  selectedPhoto.value = null
}

const loadPeople = async () => {
  const response = await fetch('http://localhost:3333/people')
  people.value = await response.json()
}

onMounted(loadPeople)

const submit = async () => {
  success.value = false

  const url = editingId.value
    ? `http://localhost:3333/people/${editingId.value}`
    : 'http://localhost:3333/people'

  const method = editingId.value ? 'PUT' : 'POST'

  const response = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(form.value),
  })

  const savedPerson = await response.json()

  await uploadPhoto(savedPerson.id)

  form.value = { ...emptyForm }
  editingId.value = null
  success.value = true

  await loadPeople()
}

const editPerson = (person) => {
  editingId.value = person.id

  form.value = {
    first_name: person.firstName,
    last_name: person.lastName,
    email: person.email,
    role: person.role,
    class_name: person.className,
    photo: person.photo,
  }
}

const deletePerson = async (personId) => {
  if (!confirm('Supprimer cette personne ?')) {
    return
  }

  await fetch(`http://localhost:3333/people/${personId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  await loadPeople()
}
</script>

<template>
  <main>
    <div class="header">
      <h1>Ajouter un utilisateur</h1>
    </div>

    <form @submit.prevent="submit" class="form">
      <input v-model="form.first_name" placeholder="Prénom" required />
      <input v-model="form.last_name" placeholder="Nom" required />
      <input v-model="form.email" placeholder="Email" required />

      <input v-model="form.role" placeholder="Fonction (ex: eleve, enseignant)" />
      <input v-model="form.class_name" placeholder="Classe" />

      <input type="file" accept="image/*" @change="handlePhotoChange" />

      <button type="submit">
        {{ editingId ? 'Modifier' : 'Ajouter' }}
      </button>
    </form>

    <p v-if="success">✅ Enregistré</p>

    <hr />

    <h2>Personnes</h2>

    <div class="grid">
      <article v-for="person in people" :key="person.id" class="card">
        <h3>{{ person.firstName }} {{ person.lastName }}</h3>
        <p>{{ person.role }}</p>
        <p>{{ person.className }}</p>
        <p>{{ person.email }}</p>

        <div class="actions">
          <button @click="editPerson(person)">Edit</button>
          <button @click="deletePerson(person.id)">Supprimer</button>
        </div>
      </article>
    </div>
  </main>
</template>

<style scoped>
main {
  max-width: 1100px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
  text-align: center; /* 👈 centre les titres */
}

.header {
  display: flex;
  justify-content: center; /* 👈 centre le titre */
  align-items: center;
  margin-bottom: 24px;
}

/* 👇 centre le formulaire */
.form {
  display: grid;
  gap: 12px;
  max-width: 520px;
  margin: 0 auto 32px; /* 👈 ça c’est la clé */
}

/* 👇 inputs un peu plus clean */
input,
button {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
}

button {
  cursor: pointer;
}

button:hover {
  opacity: 0.85;
}

/* 👇 centre la grille comme sur Home */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 260px));
  gap: 24px;
  justify-content: center; /* 👈 important */
}

/* 👇 cards améliorées */
.card {
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12);
}

.card h3 {
  margin-top: 0;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 16px;
  justify-content: center; /* 👈 centre les boutons */
}
</style>