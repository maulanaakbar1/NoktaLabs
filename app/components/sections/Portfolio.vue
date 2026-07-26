<script setup>
const sectionRef = ref(null)
useScrollReveal(sectionRef)

const portfolios = [
  {
    title: 'Aplikasi Absensi',
    image: '/images/absensi.png',
    category: 'WEB APP',
    description: 'Aplikasi absensi berbasis web.'
  },
  {
    title: 'Company Profile',
    image: '/images/company-profile.png',
    category: 'COMPANY PROFILE',
    description: 'Website company profile modern.'
  },
  {
    title: 'Aplikasi Kantin',
    image: '/images/unifood.png',
    category: 'WEB APP',
    description: 'Sistem pemesanan makanan online.'
  }
]
</script>

<template>
  <section id="portfolio" class="portfolio section" ref="sectionRef">
    <div class="container">

      <div class="section-head reveal">
        <span class="eyebrow">portfolio kami</span>
        <h2>Beberapa proyek yang sudah kami bangun</h2>
      </div>

      <div class="portfolio-list">
        <div
          class="portfolio-card reveal"
          v-for="portfolio in portfolios"
          :key="portfolio.title"
        >
          <div class="thumb-frame">
            <div class="thumb-bar">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
            </div>
            <img :src="portfolio.image" :alt="portfolio.title">
          </div>

          <div class="portfolio-body">
            <span class="portfolio-category">{{ portfolio.category }}</span>
            <h3>{{ portfolio.title }}</h3>
            <p>{{ portfolio.description }}</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.section-head{
  text-align:center;
  max-width:520px;
  margin:0 auto 48px;
}

.section-head h2{
  font-size:30px;
}

.portfolio-list{
  display:grid;
  grid-template-columns:repeat(3, 1fr);
  gap:24px;
}

.portfolio-card{
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:var(--radius);
  overflow:hidden;
  transition:transform .2s ease, box-shadow .2s ease;
}

.portfolio-card:hover{
  transform:translateY(-6px);
  box-shadow:var(--shadow);
}

.thumb-frame{
  background:#101728;
}

.thumb-bar{
  display:flex;
  gap:6px;
  padding:10px 12px;
}

.dot{
  width:8px;
  height:8px;
  border-radius:50%;
}

.dot-red{background:#ef4444;}
.dot-yellow{background:#f59e0b;}
.dot-green{background:#10b981;}

.thumb-frame img{
  width:100%;
  height:200px;
  object-fit:cover;
  display:block;
}

.portfolio-body{
  padding:22px;
}

.portfolio-category{
  display:inline-block;
  font-family:var(--font-mono);
  font-size:11px;
  font-weight:600;
  letter-spacing:.03em;
  color:var(--accent-dark);
  margin-bottom:10px;
}

.portfolio-body h3{
  font-size:17px;
  margin-bottom:8px;
}

.portfolio-body p{
  color:var(--ink-soft);
  font-size:14.5px;
}

@media (max-width:900px){
  .portfolio-list{
    grid-template-columns:1fr;
  }
}
</style>