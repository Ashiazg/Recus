<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <nav class="navbar">
      <RouterLink class="brand" to="/">Vue App</RouterLink>

      <div class="links">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About Us</RouterLink>
        <RouterLink to="/register1">Register 1</RouterLink>
        <RouterLink to="/register2">Register 2</RouterLink>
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
  color: white;
  font-size: 20px;
  font-weight: 800;
  text-decoration: none;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.links a {
  padding: 7px 10px;
  border-radius: 6px;
  color: #d9e2ec;
  text-decoration: none;
}

.links a.router-link-active {
  background: #2f6f73;
  color: white;
}

@media (max-width: 650px) {
  .navbar {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
