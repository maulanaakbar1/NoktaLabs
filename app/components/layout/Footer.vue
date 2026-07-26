<template>
  <footer class="footer">
    <div class="container footer-inner">

      <div class="footer-brand">
        <div class="logo">
          <span class="logo-mark">&lt;/&gt;</span>
          <span class="logo-text">Nokta<span class="logo-accent">Labs</span></span>
        </div>
        <p>Solusi digital untuk bisnis modern.</p>
      </div>

      <div class="footer-col">
        <h4>Navigasi</h4>
        <a href="#hero">Beranda</a>
        <a href="#about">Tentang</a>
        <a href="#services">Layanan</a>
        <a href="#portfolio">Portfolio</a>
      </div>

      <div class="footer-col">
        <h4>Kontak</h4>
        <p>📍 Jakarta, Indonesia</p>
        <p>📧 hello@noktalabs.com</p>
        <p>📞 +62 812-3456-7890</p>
      </div>

    </div>

    <div class="footer-bottom">
      <div class="container">
        <p>© 2026 NoktaLabs. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer{
  background:var(--footer-bg);
  color:var(--footer-ink);
  padding:64px 0 0;
}

.footer-inner{
  display:flex;
  justify-content:space-between;
  gap:40px;
  flex-wrap:wrap;
  padding-bottom:48px;
}

.footer-brand{
  max-width:280px;
}

.logo{
  display:flex;
  align-items:center;
  gap:10px;
  margin-bottom:14px;
}

.logo-mark{
  font-family:var(--font-mono);
  color:var(--accent);
  font-weight:600;
}

.logo-text{
  font-family:var(--font-display);
  font-weight:700;
  font-size:19px;
  color:#fff;
}

.logo-accent{
  color:var(--accent);
}

.footer-brand p{
  font-size:14.5px;
}

.footer-col h4{
  color:#fff;
  font-size:15px;
  margin-bottom:16px;
}

.footer-col a,
.footer-col p{
  display:block;
  text-decoration:none;
  color:var(--footer-ink);
  font-size:14.5px;
  margin-bottom:10px;
  transition:color .15s ease;
}

.footer-col a:hover{
  color:#fff;
}

.footer-bottom{
  border-top:1px solid #1f2937;
  padding:22px 0;
}

.footer-bottom p{
  font-size:13.5px;
  color:#8593ab;
  text-align:center;
}

@media (max-width:600px){
  .footer-inner{
    flex-direction:column;
  }
}
</style>