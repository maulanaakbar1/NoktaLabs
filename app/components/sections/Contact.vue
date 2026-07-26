<script setup>
const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <section id="contact" class="contact section section-alt" ref="sectionRef">
    <div class="container contact-inner">

      <div class="contact-info reveal">
        <span class="eyebrow">hubungi kami</span>
        <h2>Punya ide proyek? Ceritakan ke kami.</h2>
        <p>
          Isi form di samping atau hubungi kami langsung —
          tim kami akan membalas dalam 1x24 jam kerja.
        </p>

        <ul class="info-list">
          <li><span class="info-icon">📍</span> Jakarta, Indonesia</li>
          <li><span class="info-icon">📧</span> hello@noktalabs.com</li>
          <li><span class="info-icon">📞</span> +62 812-3456-7890</li>
        </ul>
      </div>

      <form class="contact-form reveal">
        <label>
          Nama
          <input type="text" placeholder="Masukkan nama">
        </label>

        <label>
          Email
          <input type="email" placeholder="Masukkan email">
        </label>

        <label>
          Pesan
          <textarea rows="5" placeholder="Ceritakan proyek Anda"></textarea>
        </label>

        <button type="submit" class="btn btn-primary">Kirim Pesan</button>
      </form>

    </div>
  </section>
</template>

<style scoped>
.contact-inner{
  display:flex;
  gap:56px;
  align-items:flex-start;
}

.contact-info{
  flex:1;
  max-width:420px;
}

.contact-info h2{
  font-size:28px;
  margin:0 0 14px;
}

.contact-info p{
  color:var(--ink-soft);
  margin-bottom:28px;
}

.info-list{
  list-style:none;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:14px;
  font-weight:500;
}

.info-icon{
  margin-right:8px;
}

.contact-form{
  flex:1;
  max-width:520px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:var(--radius);
  padding:32px;
  box-shadow:var(--shadow);
  display:flex;
  flex-direction:column;
  gap:18px;
}

.contact-form label{
  display:flex;
  flex-direction:column;
  gap:8px;
  font-size:14px;
  font-weight:600;
  color:var(--ink-soft);
}

.contact-form input,
.contact-form textarea{
  font-family:var(--font-body);
  padding:13px 14px;
  border:1px solid var(--line);
  border-radius:8px;
  font-size:15px;
  color:var(--ink);
  background:var(--bg);
  transition:border-color .15s ease;
}

.contact-form input:focus,
.contact-form textarea:focus{
  border-color:var(--accent);
  outline:none;
}

.contact-form button{
  margin-top:6px;
}

@media (max-width:860px){
  .contact-inner{
    flex-direction:column;
  }

  .contact-info, .contact-form{
    max-width:100%;
  }
}
</style>