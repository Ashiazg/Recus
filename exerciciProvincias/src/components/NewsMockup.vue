<script setup lang="ts">
const sections = ['Portada', 'Politica', 'Economia', 'Cultura', 'Esport', 'Tecnologia', 'Opinio']

const articles = [
  { id: 1, category: 'POLITICA', title: 'Eleccions municipals: analisi dels resultats' },
  { id: 2, category: 'ECONOMIA', title: 'La inflacio cau per tercer mes consecutiu' },
  { id: 3, category: 'TECNOLOGIA', title: 'IA generativa: el debat sobre el copyright' },
  { id: 4, category: 'ESPORT', title: 'La seleccio guanya el partit classificatori' },
  { id: 5, category: 'CULTURA', title: 'Nova exposicio al MACBA sobre art digital' },
  { id: 6, category: 'CIENCIA', title: 'Descobreixen una nova especie marina' },
]

const popularNews = [
  'Noticia popular 1',
  'Noticia popular 2',
  'Noticia popular 3',
  'Noticia popular 4',
]
</script>

<template>
  <section class="newspaper">
    <header class="header">
      <h2>El Diari Digital</h2>
      <p>Dimecres, 9 d'abril de 2026</p>
    </header>

    <nav class="menu">
      <span v-for="section in sections" :key="section">{{ section }}</span>
    </nav>

    <div class="content">
      <main>
        <article class="main-news">
          <p class="category">POLITICA</p>
          <h3>Acord europeu sobre regulacio de la inteligencia artificial</h3>
          <p>
            Bloc principal del diari. Aqui aniria el resum de la noticia mes important del dia.
          </p>
          <small>Autor: John Reporter - fa 2 hores</small>
        </article>

        <div class="grid">
          <article v-for="article in articles" :key="article.id" class="card">
            <p class="category">{{ article.category }}</p>
            <h3>{{ article.title }}</h3>
            <div class="image">imatge</div>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          </article>
        </div>
      </main>

      <aside>
        <section class="side-box">
          <h3>Publicitat</h3>
          <div class="ad"></div>
        </section>

        <section class="side-box">
          <h3>Mes llegides</h3>
          <p v-for="news in popularNews" :key="news">{{ news }}</p>
        </section>

        <section class="side-box">
          <h3>Newsletter</h3>
          <div class="ad small"></div>
        </section>
      </aside>
    </div>

    <footer>
      <p><strong>El Diari</strong><br />Sobre nosaltres - Contacte</p>
      <p><strong>Seccions</strong><br />Politica - Cultura - Esport</p>
      <p><strong>Xarxes</strong><br />Twitter - Instagram - YouTube</p>
    </footer>
  </section>
</template>

<style scoped>
.newspaper {
  overflow: hidden;
  background: #f4f4f4;
  border: 2px dashed #b8c2cc;
  border-radius: 8px;
  font-family: Georgia, 'Times New Roman', serif;
}

.header,
.menu,
footer {
  background: #243b53;
  color: white;
}

.header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 28px;
}

.header h2 {
  font-size: 30px;
  font-weight: 900;
}

.header p {
  font-family: Arial, sans-serif;
  font-size: 14px;
}

.menu {
  display: flex;
  overflow-x: auto;
}

.menu span {
  padding: 10px 18px;
  font-family: Arial, sans-serif;
  font-size: 13px;
  font-weight: 700;
}

.content {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 22px;
  padding: 22px 28px;
}

.main-news,
.card,
.side-box {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.main-news {
  margin-bottom: 18px;
  padding: 22px;
  border-left: 5px solid #2f6f73;
}

.main-news h3 {
  margin: 8px 0;
  color: #243b53;
  font-size: 26px;
}

.category {
  color: #2f6f73;
  font-family: Arial, sans-serif;
  font-size: 12px;
  font-weight: 700;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.card {
  padding: 16px;
}

.card h3 {
  margin: 8px 0;
  color: #243b53;
  font-size: 16px;
}

.image,
.ad {
  display: grid;
  min-height: 80px;
  margin: 10px 0;
  place-items: center;
  background: #d9e2ec;
  border-radius: 6px;
  color: #627d98;
  font-family: Arial, sans-serif;
}

aside {
  display: grid;
  align-content: start;
  gap: 14px;
}

.side-box {
  padding: 16px;
  font-family: Arial, sans-serif;
}

.side-box h3 {
  margin-bottom: 10px;
  color: #243b53;
  font-size: 15px;
  font-weight: 700;
}

.side-box p {
  padding: 6px 0;
  border-bottom: 1px solid #edf2f7;
}

.small {
  min-height: 55px;
}

footer {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding: 22px 28px;
  font-family: Arial, sans-serif;
}

@media (max-width: 900px) {
  .content,
  footer {
    grid-template-columns: 1fr;
  }

  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .header {
    display: block;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
