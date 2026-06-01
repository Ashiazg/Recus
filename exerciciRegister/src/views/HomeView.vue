<template>
  <main class="page-content">
    <section class="hero">
      <h1>Benvingut a Vue App</h1>
      <p>Aplicacio Vue amb Vue Router, formularis i exercicis practics.</p>
    </section>

    <section class="page-body">
      <h2>Sobre aquesta aplicacio</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
        nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
        deserunt mollit anim id est laborum.
      </p>
    </section>
  </main>
</template>

<style scoped>
.page-content {
  min-height: calc(100vh - 56px);
}

.hero {
  padding: 48px 24px;
  background: #243b53;
  color: white;
  text-align: center;
}

h1 {
  margin-bottom: 8px;
  font-size: 32px;
  font-weight: 800;
}

.hero p {
  max-width: 600px;
  margin: 0 auto;
  opacity: 0.9;
}

.page-body {
  max-width: 860px;
  margin: 32px auto;
  padding: 0 24px;
}

h2 {
  margin-bottom: 8px;
  color: #243b53;
  font-size: 22px;
}

.page-body p {
  margin-bottom: 14px;
  color: #52606d;
}
</style>
