<template>
  <section id="faq" class="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
    <!-- Animated Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-16 right-8 w-52 h-52 md:w-80 md:h-80 bg-[#6b7d4f] rounded-full blur-3xl"></div>
      <div class="absolute bottom-16 left-8 w-64 h-64 md:w-[400px] md:h-[400px] bg-[#d97948] rounded-full blur-3xl"></div>
    </div>

    <div class="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10 max-w-6xl">
      
      <!-- Header -->
      <div class="text-center mb-10 sm:mb-12 lg:mb-16 fade-in">
        <div class="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div class="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#c65d2f]"></div>
          <span class="text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d2f] uppercase">FAQ</span>
          <div class="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#c65d2f]"></div>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
          Frequently Asked<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]">Questions</span>
        </h2>
        <p class="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d5016]/60 max-w-2xl mx-auto font-medium leading-relaxed px-4">
          Find everything you need to know about GroceryEscort
        </p>
      </div>

      <!-- FAQ Accordion -->
      <div class="max-w-3xl mx-auto space-y-2 sm:space-y-3 mb-12 sm:mb-16 lg:mb-20">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          class="group fade-in bg-white rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-b-4"
          :class="[
            index === 0 ? 'border-[#c65d2f]' : 
            index === 1 ? 'border-[#4a7c2e]' : 
            index === 2 ? 'border-[#d97948]' : 
            'border-[#6b7d4f]'
          ]"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <!-- Question Header -->
          <button
            class="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-3 hover:bg-[#fefae0] transition-all duration-300"
            @click="toggleFaq(index)"
          >
            <h3 class="text-sm sm:text-base lg:text-lg font-bold text-[#2d5016] group-hover:text-[#4a7c2e] transition-colors duration-300 pr-3 leading-tight">
              {{ faq.question }}
            </h3>
            
            <!-- Icon -->
            <div 
              class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#d97948] rounded sm:rounded-lg flex items-center justify-center transition-all duration-300 shadow-md"
              :class="{ 'rotate-180': activeFaq === index }"
            >
              <i 
                class="fas fa-chevron-down text-white text-xs sm:text-sm transition-all duration-300"
              ></i>
            </div>
          </button>

          <!-- Answer Content -->
          <div 
            class="overflow-hidden transition-all duration-500 ease-in-out"
            :style="{ 
              maxHeight: activeFaq === index ? '500px' : '0',
              opacity: activeFaq === index ? '1' : '0'
            }"
          >
            <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
              <div class="h-px bg-gradient-to-r from-[#c65d2f]/20 to-[#4a7c2e]/20 mb-3 sm:mb-4"></div>
              <p class="text-xs sm:text-sm text-[#2d5016]/70 leading-relaxed font-medium">
                {{ faq.answer }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div class="fade-in">
        <div class="bg-white rounded-lg sm:rounded-xl p-5 sm:p-6 lg:p-8 shadow-xl border-t-4 sm:border-t-6 border-[#c65d2f] max-w-2xl mx-auto text-center">
          <p class="text-sm sm:text-base font-bold text-[#2d5016] mb-2 sm:mb-3">
            Still have questions?
          </p>
          <a 
            href="#contact"
            class="inline-flex items-center gap-1.5 text-[#c65d2f] font-bold text-xs sm:text-sm hover:text-[#4a7c2e] transition-colors duration-300"
          >
            Contact us
            <i class="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FAQ',
  data() {
    return {
      activeFaq: null,
      faqs: [
        {
          question: 'Is GroceryEscort really free?',
          answer: 'Yes! GroceryEscort is completely free to download and use with no hidden charges or in-app purchases.'
        },
        {
          question: 'Does the app work offline?',
          answer: 'Absolutely! GroceryEscort works perfectly offline. All your lists and data are saved locally on your device.'
        },
        {
          question: 'How does the budget tracking work?',
          answer: 'The app tracks your spending in real-time as you add items to your list. You can set weekly, monthly and yearly budget and keep track with your spending.'
        },
        {
          question: 'Is my data secure?',
          answer: 'Your privacy is important to us. All your shopping data stays on your device.'
        }
      ]
    }
  },
  mounted() {
    this.setupScrollAnimation()
  },
  methods: {
    toggleFaq(index) {
      this.activeFaq = this.activeFaq === index ? null : index
    },
    setupScrollAnimation() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.1 })

      const fadeElements = this.$el.querySelectorAll('.fade-in')
      fadeElements.forEach(element => {
        observer.observe(element)
      })
    }
  }
}
</script>

<style scoped>
.fade-in {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

h1, h2, h3, h4, h5, h6 {
  overflow-wrap: break-word;
  word-wrap: break-word;
}

@media (max-width: 640px) {
  .container {
    overflow-x: hidden;
  }
}
</style>