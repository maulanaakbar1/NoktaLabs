<script setup>
const isOpen = ref(false)

const links = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' }
]

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <nav class="navbar">
    <div class="container navbar-inner">
      <a href="#hero" class="logo" @click="closeMenu">
        <span class="logo-mark">&lt;/&gt;</span>
        <span class="logo-text">Nokta<span class="logo-accent">Labs</span></span>
      </a>

      <ul class="nav-links">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href">{{ link.label }}</a>
        </li>
      </ul>

      <a href="#contact" class="btn btn-primary nav-cta">Mulai Proyek</a>

      <button
        class="nav-toggle"
        :class="{ 'is-open': isOpen }"
        aria-label="Buka menu"
        @click="isOpen = !isOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <transition name="fade-slide">
      <div v-if="isOpen" class="nav-mobile">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          @click="closeMenu"
        >{{ link.label }}</a>
        <a href="#contact" class="btn btn-primary" @click="closeMenu">Mulai Proyek</a>
      </div>
    </transition>
  </nav>
</template>

<style scoped>
.navbar{
  position:sticky;
  top:0;
  z-index:100;
  background:rgba(246,248,251,.82);
  backdrop-filter:blur(10px);
  border-bottom:1px solid var(--line);
}

.navbar-inner{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:76px;
}

.logo{
  display:flex;
  align-items:center;
  gap:10px;
  text-decoration:none;
  color:var(--ink);
}

.logo-mark{
  font-family:var(--font-mono);
  font-weight:600;
  color:var(--accent);
  font-size:15px;
}

.logo-text{
  font-family:var(--font-display);
  font-weight:700;
  font-size:19px;
}

.logo-accent{
  color:var(--accent-dark);
}

.nav-links{
  display:flex;
  list-style:none;
  gap:32px;
}

.nav-links a{
  text-decoration:none;
  color:var(--ink-soft);
  font-weight:500;
  font-size:15px;
  transition:color .15s ease;
}

.nav-links a:hover{
  color:var(--ink);
}

.nav-cta{
  padding:10px 20px;
}

.nav-toggle{
  display:none;
  flex-direction:column;
  gap:5px;
  background:none;
  border:none;
  cursor:pointer;
  padding:8px;
}

.nav-toggle span{
  width:22px;
  height:2px;
  background:var(--ink);
  transition:transform .2s ease, opacity .2s ease;
}

.nav-toggle.is-open span:nth-child(1){
  transform:translateY(7px) rotate(45deg);
}

.nav-toggle.is-open span:nth-child(2){
  opacity:0;
}

.nav-toggle.is-open span:nth-child(3){
  transform:translateY(-7px) rotate(-45deg);
}

.nav-mobile{
  display:none;
}

.fade-slide-enter-active, .fade-slide-leave-active{
  transition:opacity .2s ease;
}

.fade-slide-enter-from, .fade-slide-leave-to{
  opacity:0;
}

@media (max-width:860px){
  .nav-links, .nav-cta{
    display:none;
  }

  .nav-toggle{
    display:flex;
  }

  .nav-mobile{
    display:flex;
    flex-direction:column;
    gap:4px;
    padding:16px 24px 24px;
    border-top:1px solid var(--line);
    background:var(--bg);
  }

  .nav-mobile a{
    padding:12px 0;
    text-decoration:none;
    color:var(--ink);
    font-weight:500;
    border-bottom:1px solid var(--line);
  }

  .nav-mobile .btn{
    margin-top:12px;
  }
}
</style>