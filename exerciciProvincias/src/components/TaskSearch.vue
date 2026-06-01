<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

interface Task {
  id: number
  userId: number
  title: string
  completed: boolean
}

const searchText = ref('')
const tasks = ref<Task[]>([])
const loading = ref(true)
const error = ref('')

const filteredTasks = computed(() => {
  const text = searchText.value.trim().toLowerCase()

  if (text.length < 3) {
    return tasks.value
  }

  return tasks.value.filter((task) => task.title.toLowerCase().includes(text))
})

const resultMessage = computed(() => {
  if (searchText.value.trim().length >= 3) {
    return `${filteredTasks.value.length} resultats per "${searchText.value}"`
  }

  return `${tasks.value.length} tasques en total`
})

onMounted(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    tasks.value = (await response.json()) as Task[]
  } catch (err) {
    console.error(err)
    error.value = "No s'han pogut carregar les tasques."
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section class="box">
    <h2>Buscador de tasques</h2>

    <input
      v-model="searchText"
      type="text"
      placeholder="Busca per titol (a partir de 3 lletres)"
    />

    <p v-if="searchText.length > 0 && searchText.length < 3" class="hint">
      Escriu {{ 3 - searchText.length }} caracter(s) mes per filtrar.
    </p>

    <p class="count">{{ resultMessage }}</p>

    <p v-if="loading" class="message">Carregant tasques...</p>
    <p v-else-if="error" class="message error">{{ error }}</p>
    <p v-else-if="filteredTasks.length === 0" class="message">
      No hi ha tasques que coincideixin amb "{{ searchText }}".
    </p>

    <ul v-else class="list">
      <li v-for="task in filteredTasks" :key="task.id" :class="{ done: task.completed }">
        <span>{{ task.completed ? 'OK' : '--' }}</span>
        <span>{{ task.title }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.box {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px;
  background: white;
  border: 1px solid #d8dee9;
  border-radius: 8px;
}

h2 {
  margin-bottom: 16px;
  color: #243b53;
  font-size: 24px;
}

input {
  width: 100%;
  padding: 11px;
  border: 1px solid #bcccdc;
  border-radius: 6px;
}

.hint,
.count {
  margin-top: 10px;
  color: #52606d;
}

.hint {
  color: #b35c00;
}

.message {
  margin-top: 20px;
  padding: 18px;
  text-align: center;
}

.error {
  background: #ffebee;
  color: #b71c1c;
  border-radius: 6px;
}

.list {
  max-height: 500px;
  margin-top: 16px;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: 42px 1fr;
  gap: 10px;
  padding: 9px;
  border-bottom: 1px solid #edf2f7;
}

.done {
  color: #8a8f98;
  text-decoration: line-through;
}
</style>
