// composables/useScrollReveal.js
// Auto-imported by Nuxt. Usage inside a component:
//
//   const sectionRef = ref(null)
//   useScrollReveal(sectionRef)
//   <section ref="sectionRef">...<div class="reveal">...</div></section>
//
export function useScrollReveal(rootRef) {
  onMounted(() => {
    if (!rootRef.value) return
    const els = rootRef.value.querySelectorAll('.reveal')

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window) || prefersReduced) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    els.forEach((el) => io.observe(el))
  })
}