<script setup>
const sectionRef = ref(null)
useScrollReveal(sectionRef)

const services = [
  {
    tag: 'WEB',
    title: 'Website Development',
    description: 'Membangun website modern dan responsif.'
  },
  {
    tag: 'UI/UX',
    title: 'UI/UX Design',
    description: 'Mendesain tampilan yang menarik.'
  },
  {
    tag: 'OPS',
    title: 'Maintenance',
    description: 'Perawatan website agar tetap optimal.'
  },
  {
    tag: 'APP',
    title: 'App Development',
    description: 'Membangun aplikasi mobile yang inovatif.'
  }
]
</script>

<template>
  <section id="services" class="services section section-alt" ref="sectionRef">
    <div class="container">

      <div class="section-head reveal">
        <span class="eyebrow">layanan kami</span>
        <h2>Apa yang bisa kami kerjakan</h2>
      </div>

      <div class="service-list">
        <div
          class="service-card reveal"
          v-for="service in services"
          :key="service.title"
        >
          <span class="service-tag">{{ service.tag }}</span>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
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

.service-list{
  display:grid;
  grid-template-columns:repeat(4, 1fr);
  gap:20px;
}

.service-card{
  background:var(--surface);
  padding:28px 24px;
  border:1px solid var(--line);
  border-radius:var(--radius);
  transition:transform .2s ease, box-shadow .2s ease, border-color .2s ease;
}

.service-card:hover{
  transform:translateY(-6px);
  box-shadow:var(--shadow);
  border-color:transparent;
}

.service-tag{
  display:inline-block;
  font-family:var(--font-mono);
  font-size:12px;
  font-weight:600;
  color:var(--accent-dark);
  background:rgba(13,148,136,.1);
  padding:4px 10px;
  border-radius:6px;
  margin-bottom:16px;
}

.service-card h3{
  font-size:18px;
  margin-bottom:10px;
}

.service-card p{
  color:var(--ink-soft);
  font-size:14.5px;
}

@media (max-width:900px){
  .service-list{
    grid-template-columns:repeat(2, 1fr);
  }
}

@media (max-width:560px){
  .service-list{
    grid-template-columns:1fr;
  }
}
</style>