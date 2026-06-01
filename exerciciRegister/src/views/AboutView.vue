<template>
  <main class="page-content">
    <section class="hero">
      <h1>Sobre Nosaltres</h1>
      <p>Coneix el nostre equip i la nostra missio.</p>
    </section>

    <section class="page-body">
      <h2>La nostra missio</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
        ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
        ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>

      <h2>El nostre equip</h2>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
        nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
        deserunt mollit anim id est laborum.
      </p>
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
        laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
        architecto beatae vitae dicta sunt explicabo.
      </p>
      <p>
        Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
        consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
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
  background: #2f6f73;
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
  margin: 24px 0 8px;
  color: #243b53;
  font-size: 22px;
}

.page-body p {
  margin-bottom: 14px;
  color: #52606d;
}
</style>
