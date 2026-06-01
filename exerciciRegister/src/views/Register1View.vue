<script setup lang="ts">
import RegisterForm from '@/components/RegisterForm.vue'
</script>

<template>
  <main class="page">
    <RegisterForm
      title="Register 1"
      subtitle="Formulari amb Vue, v-model i validacio manual."
    />
  </main>
</template>

<style scoped>
.page {
  padding: 32px 16px;
}
</style>
