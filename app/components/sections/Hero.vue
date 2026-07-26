<script setup>
const sectionRef = ref(null)
useScrollReveal(sectionRef)

const codeLines = [
  '<template>',
  '  <YourBusiness',
  '    :fast="true"',
  '    :responsive="true"',
  '  />',
  '</template>'
]

const typedLines = ref([])
const currentLine = ref('')

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    typedLines.value = [...codeLines]
    return
  }

  let lineIndex = 0
  let charIndex = 0

  function typeNext() {
    if (lineIndex >= codeLines.length) {
      setTimeout(() => {
        typedLines.value = []
        currentLine.value = ''
        lineIndex = 0
        charIndex = 0
        typeNext()
      }, 1800)
      return
    }

    const line = codeLines[lineIndex]
    charIndex++
    currentLine.value = line.slice(0, charIndex)

    if (charIndex >= line.length) {
      typedLines.value.push(line)
      currentLine.value = ''
      lineIndex++
      charIndex = 0
      setTimeout(typeNext, 220)
    } else {
      setTimeout(typeNext, 28)
    }
  }

  typeNext()
})
</script>

<template>
  <section id="hero" class="hero" ref="sectionRef">
    <div class="hero-grid">
      <div class="container hero-inner">

        <div class="hero-content reveal">
          <span class="eyebrow">// digital product studio</span>

          <h1>
            Website & aplikasi yang dibangun rapi,
            <span class="highlight">bukan asal jadi.</span>
          </h1>

          <p class="hero-lead">
            NoktaLabs membantu bisnis Anda tumbuh lewat produk digital
            yang cepat, rapi secara kode, dan enak dipakai — dari
            company profile sampai aplikasi internal.
          </p>

          <div class="hero-actions">
            <a href="#contact" class="btn btn-primary">Mulai Proyek</a>
            <a href="#portfolio" class="btn btn-ghost">Lihat Portfolio</a>
          </div>
        </div>

        <div class="hero-visual reveal">
          <div class="browser-mock">
            <div class="browser-bar">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
              <span class="browser-url">noktalabs.dev</span>
            </div>
            <div class="browser-body">
              <pre><code><span v-for="(line, i) in typedLines" :key="i">{{ line }}
</span><span class="cursor-line">{{ currentLine }}<span class="cursor">▍</span></span></code></pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{
  padding:88px 0 96px;
  position:relative;
  overflow:hidden;
  background-image:
    radial-gradient(circle, var(--line) 1px, transparent 1px);
  background-size:28px 28px;
  background-position:center top;
}

.hero::after{
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(180deg, rgba(246,248,251,0) 0%, var(--bg) 82%);
  pointer-events:none;
}

.hero-inner{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:56px;
  position:relative;
  z-index:1;
}

.hero-content{
  flex:1;
  max-width:540px;
}

.hero h1{
  font-size:44px;
  margin-bottom:22px;
}

.highlight{
  color:var(--accent-dark);
}

.hero-lead{
  color:var(--ink-soft);
  font-size:17px;
  margin-bottom:32px;
  max-width:460px;
}

.hero-actions{
  display:flex;
  gap:14px;
  flex-wrap:wrap;
}

.hero-visual{
  flex:1;
  display:flex;
  justify-content:center;
  max-width:520px;
}

.browser-mock{
  width:100%;
  background:#101728;
  border-radius:12px;
  box-shadow:var(--shadow);
  overflow:hidden;
  border:1px solid #1f2937;
}

.browser-bar{
  display:flex;
  align-items:center;
  gap:8px;
  padding:12px 16px;
  background:#161f33;
  border-bottom:1px solid #232f45;
}

.dot{
  width:10px;
  height:10px;
  border-radius:50%;
}

.dot-red{background:#ef4444;}
.dot-yellow{background:#f59e0b;}
.dot-green{background:#10b981;}

.browser-url{
  margin-left:12px;
  font-family:var(--font-mono);
  font-size:12px;
  color:#8b98b3;
  background:#0d1523;
  padding:4px 12px;
  border-radius:6px;
}

.browser-body{
  padding:26px 22px;
  min-height:220px;
}

.browser-body pre{
  font-family:var(--font-mono);
  font-size:14px;
  line-height:1.9;
  color:#d6e4ff;
  white-space:pre-wrap;
  word-break:break-word;
}

.cursor{
  color:var(--accent);
  animation:blink 1s step-start infinite;
}

@keyframes blink{
  50%{ opacity:0; }
}

@media (max-width:900px){
  .hero-inner{
    flex-direction:column;
  }

  .hero-content, .hero-visual{
    max-width:100%;
  }

  .hero h1{
    font-size:32px;
  }
}
</style>