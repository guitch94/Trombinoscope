<script setup>
import { ref, onMounted } from 'vue'

const people = ref([])
const brokenImages = ref({})

const handleImageError = (personId) => {
  brokenImages.value[personId] = true
}

onMounted(async () => {
  const response = await fetch('http://localhost:3333/people')
  people.value = await response.json()
})
</script>

<template>
  <main>
    <h1>Trombinoscope</h1>

    <div v-if="people.length === 0">
      Aucune personne pour le moment.
    </div>

    <div v-else class="grid">
      <article v-for="person in people" :key="person.id" class="card">
        <div class="avatar">
        <img
            v-if="person.photo && !brokenImages[person.id]"
            :src="person.photo.startsWith('http') ? person.photo : `http://localhost:3333${person.photo}`"
            @error="handleImageError(person.id)"
        />

        <span v-else>
            {{ person.firstName?.[0] }}{{ person.lastName?.[0] }}
        </span>
        </div>

        <h2>{{ person.firstName }} {{ person.lastName }}</h2>
        <p>{{ person.role }}</p>
        <p>{{ person.className }}</p>
        <p>{{ person.email }}</p>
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
  text-align: center;
}

h1 {
  margin-bottom: 28px;
}

/* 👇 centre la grille */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 260px));
  gap: 24px;
  justify-content: center;
}

/* 👇 cards améliorées */
.card {
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

/* 👇 petit effet hover sympa */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12);
}

.avatar {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: #e5e5e5;
  display: grid;
  place-items: center;
  margin: 0 auto 16px;
  font-weight: bold;
  font-size: 26px;
  overflow: hidden;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar span {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.card h2 {
  margin: 12px 0;
}

.card p {
  margin: 6px 0;
  color: #555;
}
</style>