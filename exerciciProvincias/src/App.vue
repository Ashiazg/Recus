<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <nav class="navbar">
      <RouterLink class="brand" to="/">Exercicis Vue</RouterLink>

      <div class="links">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/exercici1">Ex. 1</RouterLink>
        <RouterLink to="/exercici2">Ex. 2</RouterLink>
        <RouterLink to="/exercici3">Ex. 3</RouterLink>
      </div>
    </nav>

    <RouterView />
  </div>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 24px;
  background: #243b53;
  color: white;
  box-shadow: 0 2px 8px rgb(0 0 0 / 15%);
}

.brand {
  font-size: 20px;
  font-weight: 800;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

a {
  color: white;
  text-decoration: none;
}

.links a {
  padding: 7px 10px;
  border-radius: 6px;
  color: #d9e2ec;
}

.links a.router-link-active {
  background: #2f6f73;
  color: white;
}

@media (max-width: 600px) {
  .navbar {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
