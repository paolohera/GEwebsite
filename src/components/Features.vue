<template>
  <section id="features" class="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
    <!-- Animated Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-16 right-8 w-52 h-52 md:w-80 md:h-80 bg-[#4a7c2e] rounded-full blur-3xl"></div>
      <div class="absolute bottom-16 left-8 w-64 h-64 md:w-[400px] md:h-[400px] bg-[#c65d2f] rounded-full blur-3xl"></div>
    </div>

    <div class="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10 max-w-6xl">
      
      <!-- Header -->
      <div class="text-center mb-10 sm:mb-12 lg:mb-16 fade-in">
        <div class="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div class="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#c65d2f]"></div>
          <span class="text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d2f] uppercase">Features</span>
          <div class="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#c65d2f]"></div>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
          Powerful Tools<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]">For Smart Shopping</span>
        </h2>
        <p class="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d5016]/60 max-w-2xl mx-auto font-medium leading-relaxed px-4">
          Everything you need to master your grocery shopping in one simple app
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-12 sm:mb-16 lg:mb-20">
        <div 
          v-for="(feature, index) in features" 
          :key="feature.title"
          class="group fade-in bg-white rounded-lg sm:rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-4 border-transparent hover:border-[#c65d2f]"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <!-- Icon Container -->
          <div class="relative inline-block mb-3 sm:mb-4">
            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <i :class="`fas fa-${feature.icon} text-white text-lg sm:text-xl`"></i>
            </div>
            <!-- Subtle glow effect -->
            <div class="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300"></div>
          </div>
          
          <!-- Content -->
          <h3 class="text-base sm:text-lg lg:text-xl font-bold text-[#2d5016] mb-2 leading-tight">{{ feature.title }}</h3>
          <p class="text-xs sm:text-sm text-[#2d5016]/70 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>

      <!-- Highlight Box -->
      <div class="fade-in">
        <div class="bg-gradient-to-r from-[#2d5016] to-[#4a7c2e] rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
          <!-- Decorative elements -->
          <div class="absolute top-0 right-0 w-52 h-52 sm:w-80 sm:h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div class="absolute bottom-0 left-0 w-52 h-52 sm:w-80 sm:h-80 bg-[#c65d2f]/10 rounded-full blur-3xl"></div>
          
          <div class="relative z-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <div class="flex-shrink-0">
              <div class="w-14 h-14 sm:w-16 sm:h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border-2 border-white/30">
                <i class="fas fa-plane text-white text-xl sm:text-2xl"></i>
              </div>
            </div>
            <div class="flex-1 text-center sm:text-left">
              <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">Works 100% Offline</h3>
              <p class="text-white/80 text-sm sm:text-base leading-relaxed">
                No internet connection required! All features work perfectly offline, so you can shop anywhere, anytime without worrying about data or connectivity.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: 'Features',
  data() {
    return {
      features: [
        {
          icon: 'list-check',
          title: 'Smart List Builder',
          description: 'Add items individually or by bulk. Organized items with timestamps and easy management.'
        },
        {
          icon: 'history',
          title: 'Purchase History',
          description: 'Review past purchases with timestamps and prices to track your spending habits.'
        },
        {
          icon: 'money-bill-wave',
          title: 'Real-Time Budgeting',
          description: 'Watch your total cost update live as you shop to avoid checkout surprises.'
        },
        {
          icon: 'chart-pie',
          title: 'Budget Analytics',
          description: 'Visual breakdowns of your spending compared to budget goals with insights.'
        }
      ]
    }
  },
  mounted() {
    this.setupScrollAnimation()
  },
  methods: {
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