<script setup>
const sectionRef = ref(null)
useScrollReveal(sectionRef)

const points = [
  'Tim yang mengerti kebutuhan bisnis, bukan cuma coding',
  'Berpengalaman membangun aplikasi web & mobile',
  'Selalu tepat waktu, dari brief sampai rilis'
]
</script>

<template>
  <section id="about" class="about section" ref="sectionRef">
    <div class="container about-inner">

      <div class="about-image reveal">
        <img src="/images/IHSG.jpg" alt="Tim NoktaLabs sedang bekerja">
        <div class="badge-float">
          <span class="badge-icon">✓</span>
          <span>Kualitas terjamin</span>
        </div>
      </div>

      <div class="about-content reveal">
        <span class="eyebrow">tentang kami</span>
        <h2>Kami membangun produk digital yang benar-benar dipakai</h2>

        <p>
          NoktaLabs berfokus membuat website dan aplikasi modern, cepat,
          dan responsif — supaya bisnis Anda tampil profesional dan
          mudah diakses siapa saja, kapan saja.
        </p>

        <ul class="point-list">
          <li v-for="point in points" :key="point">
            <span class="check">✓</span>
            <span>{{ point }}</span>
          </li>
        </ul>
      </div>

    </div>
  </section>
</template>

<style scoped>
.about-inner{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:64px;
}

.about-image{
  width:44%;
  position:relative;
}

.about-image img{
  width:100%;
  border-radius:var(--radius);
  display:block;
  box-shadow:var(--shadow);
}

.badge-float{
  position:absolute;
  bottom:-18px;
  left:-18px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:12px;
  padding:12px 16px;
  display:flex;
  align-items:center;
  gap:10px;
  font-size:14px;
  font-weight:600;
  box-shadow:var(--shadow);
}

.badge-icon{
  width:24px;
  height:24px;
  border-radius:50%;
  background:var(--accent);
  color:#fff;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:13px;
}

.about-content{
  width:50%;
}

.about-content h2{
  font-size:32px;
  margin:0 0 18px;
}

.about-content p{
  color:var(--ink-soft);
  margin-bottom:26px;
}

.point-list{
  list-style:none;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:14px;
}

.point-list li{
  display:flex;
  align-items:flex-start;
  gap:12px;
  font-weight:500;
}

.check{
  color:var(--accent-dark);
  font-weight:700;
}

@media (max-width:860px){
  .about-inner{
    flex-direction:column;
  }

  .about-image, .about-content{
    width:100%;
  }

  .badge-float{
    left:16px;
  }
}
</style>