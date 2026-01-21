<template>
  <section id="about" class="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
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
          <span class="text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d2f] uppercase">About Us</span>
          <div class="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#c65d2f]"></div>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
          Revolutionizing<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]">Grocery Shopping</span>
        </h2>
        <p class="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d5016]/60 max-w-2xl mx-auto font-medium leading-relaxed px-4">
          Experience a smarter way to shop with intelligent budgeting and seamless organization
        </p>
      </div>

      <!-- Main Story Section -->
      <div class="mb-12 sm:mb-16 lg:mb-20 fade-in">
        <div class="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden">
          <div class="grid lg:grid-cols-2 gap-0">
            <!-- Left: Image/Visual -->
            <div class="relative h-56 sm:h-72 lg:h-auto bg-gradient-to-br from-[#2d5016] to-[#4a7c2e] p-6 sm:p-8 lg:p-10 flex items-center justify-center">
              <div class="absolute inset-0 opacity-10">
                <div class="absolute top-8 right-8 w-28 sm:w-36 h-28 sm:h-36 border-4 border-white rounded-full"></div>
                <div class="absolute bottom-8 left-8 w-20 sm:w-28 h-20 sm:h-28 border-4 border-white rounded-lg rotate-45"></div>
              </div>
              <div class="relative text-center">
                <div class="w-20 h-20 sm:w-28 sm:h-28 mx-auto mb-4 sm:mb-6 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center border-4 border-white/20">
                  <i class="fas fa-shopping-basket text-white text-3xl sm:text-4xl lg:text-5xl"></i>
                </div>
                <h3 class="text-white text-xl sm:text-2xl font-bold mb-2">Your Smart Companion</h3>
                <p class="text-white/80 text-sm sm:text-base">Empowering Better Shopping</p>
              </div>
            </div>
            
            <!-- Right: Content -->
            <div class="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight">
                Designed for Modern Shoppers
              </h3>
              <div class="space-y-3 sm:space-y-4 text-sm sm:text-base text-[#2d5016]/70 leading-relaxed">
                <p>
                  <strong class="text-[#c65d2f] font-bold">GroceryEscort</strong> transforms the way you shop by putting complete control in your hands. No more budget surprises or forgotten items.
                </p>
                <p>
                  Our intelligent system helps you <strong class="text-[#2d5016] font-bold">plan, track, and analyze</strong> every shopping trip with precision, ensuring you stay within budget while getting everything you need.
                </p>
                <p>
                  Built with privacy in mind, GroceryEscort works <strong class="text-[#4a7c2e] font-bold">completely offline</strong>, keeping your shopping data secure on your device. Free, no strings attached.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Key Features Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16 lg:mb-20">
        <div 
          v-for="(feature, index) in features" 
          :key="feature.title"
          class="group fade-in bg-white rounded-lg sm:rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-4 border-transparent hover:border-[#c65d2f]"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
            <i :class="`fas fa-${feature.icon} text-white text-lg sm:text-xl`"></i>
          </div>
          <h4 class="text-base sm:text-lg lg:text-xl font-bold text-[#2d5016] mb-2 leading-tight">{{ feature.title }}</h4>
          <p class="text-xs sm:text-sm text-[#2d5016]/70 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>

      <!-- How It Works Section -->
      <div class="mb-12 sm:mb-16 lg:mb-20 fade-in">
        <div class="text-center mb-10 sm:mb-12">
          <h3 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d5016] mb-2 sm:mb-3 leading-tight px-4">
            How It <span class="text-[#c65d2f]">Works</span>
          </h3>
          <p class="text-sm sm:text-base lg:text-lg text-[#2d5016]/60 px-4">Three simple steps to organized shopping</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          <div 
            v-for="step in howItWorks" 
            :key="step.number"
            class="relative"
          >
            <div class="absolute -top-3 -left-3 w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg"
                 :class="step.color">
              {{ step.number }}
            </div>
            <div class="bg-gradient-to-br from-white to-[#fefae0] rounded-xl p-6 shadow-lg border border-[#4a7c2e]/10 h-full">
              <div class="w-14 h-14 rounded-lg bg-white shadow-md flex items-center justify-center mb-4 mx-auto">
                <i :class="`fas fa-${step.icon} text-xl`" :style="{ color: step.iconColor }"></i>
              </div>
              <h4 class="text-lg sm:text-xl font-bold text-[#2d5016] mb-2 text-center">{{ step.title }}</h4>
              <p class="text-xs sm:text-sm text-[#2d5016]/70 text-center leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- What Makes Us Different -->
      <div class="mb-12 sm:mb-16 lg:mb-20 fade-in">
        <div class="text-center mb-10 sm:mb-12">
          <h3 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d5016] mb-2 sm:mb-3 leading-tight px-4">
            Why Choose <span class="text-[#c65d2f]">GroceryEscort</span>
          </h3>
          <p class="text-sm sm:text-base lg:text-lg text-[#2d5016]/60 px-4">Built around what shoppers actually need</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div 
            v-for="benefit in benefits" 
            :key="benefit.title"
            class="rounded-xl p-6 sm:p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            :class="benefit.gradient"
          >
            <div class="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-4">
              <i :class="`fas fa-${benefit.icon} text-2xl`"></i>
            </div>
            <h4 class="text-xl sm:text-2xl font-bold mb-3">{{ benefit.title }}</h4>
            <p class="text-white/90 leading-relaxed text-sm">{{ benefit.description }}</p>
          </div>
        </div>
      </div>

      <!-- Core Values -->
      <div class="mb-12 sm:mb-16 lg:mb-20 fade-in">
        <div class="bg-gradient-to-br from-[#2d5016] via-[#4a7c2e] to-[#2d5016] rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden">
          <div class="absolute top-0 right-0 w-52 h-52 sm:w-80 sm:h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div class="absolute bottom-0 left-0 w-52 h-52 sm:w-80 sm:h-80 bg-[#c65d2f]/10 rounded-full blur-3xl"></div>
          
          <div class="relative z-10">
            <div class="text-center mb-8 sm:mb-10 lg:mb-12">
              <h3 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 leading-tight">Our Core Principles</h3>
              <div class="w-14 sm:w-16 h-1 bg-[#c65d2f] mx-auto rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
              <div 
                v-for="value in values" 
                :key="value.title"
                class="text-center"
              >
                <div class="w-14 h-14 sm:w-16 sm:h-16 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-white/20">
                  <i :class="`fas fa-${value.icon} text-2xl sm:text-3xl`"></i>
                </div>
                <h4 class="text-lg sm:text-xl font-bold mb-2">{{ value.title }}</h4>
                <p class="text-xs sm:text-sm text-white/80 leading-relaxed">{{ value.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center fade-in">
        <div class="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 shadow-2xl max-w-3xl mx-auto border-t-4 sm:border-t-6 border-[#c65d2f]">
          <div class="inline-flex items-center gap-2 px-3 sm:px-4 py-1 bg-[#c65d2f]/10 rounded-full mb-4 sm:mb-6">
            <span class="w-2 h-2 sm:w-2 sm:h-2 bg-[#c65d2f] rounded-full animate-pulse"></span>
            <span class="text-xs font-bold tracking-wider text-[#c65d2f] uppercase">Start Shopping Smarter</span>
          </div>
          
          <h3 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
            Get Started Today
          </h3>
          
          <p class="text-sm sm:text-base lg:text-lg text-[#2d5016]/70 mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed px-4">
            Join shoppers who've taken control of their grocery budget with GroceryEscort
          </p>

          <button
            @click="downloadApp"
            class="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 bg-gradient-to-r from-[#c65d2f] to-[#d97948] text-white font-bold text-sm sm:text-base lg:text-lg rounded-lg sm:rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden"
          >
            <span class="absolute inset-0 bg-gradient-to-r from-[#d97948] to-[#c65d2f] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <i class="fab fa-android text-lg sm:text-xl relative z-10"></i>
            <span class="relative z-10">Download Free App</span>
            <i class="fas fa-arrow-right text-xs sm:text-sm relative z-10 group-hover:translate-x-2 transition-transform duration-300"></i>
          </button>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-4 sm:mt-6 text-xs text-[#2d5016]/60">
            <div class="flex items-center gap-1">
              <i class="fas fa-check-circle text-[#4a7c2e]"></i>
              <span>6.86MB Only</span>
            </div>
            <div class="flex items-center gap-1">
              <i class="fas fa-check-circle text-[#4a7c2e]"></i>
              <span>100% Offline</span>
            </div>
            <div class="flex items-center gap-1">
              <i class="fas fa-check-circle text-[#4a7c2e]"></i>
              <span>Always Free</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      features: [
        {
          icon: 'chart-pie',
          title: 'Budget Insights',
          description: 'Visualize your spending with clear breakdowns and track where every peso goes.'
        },
        {
          icon: 'clock-rotate-left',
          title: 'Shopping History',
          description: 'Review past purchases and identify patterns to optimize future shopping trips.'
        },
        {
          icon: 'feather',
          title: 'Ultra Lightweight',
          description: 'Just 6.86MB - minimal storage footprint with maximum functionality.'
        }
      ],
      howItWorks: [
        {
          number: 1,
          icon: 'list-check',
          iconColor: '#c65d2f',
          color: 'bg-[#c65d2f]',
          title: 'Create Your List',
          description: 'Add items with prices and quantities. Set your budget and let the app handle the math.'
        },
        {
          number: 2,
          icon: 'cart-shopping',
          iconColor: '#4a7c2e',
          color: 'bg-[#4a7c2e]',
          title: 'Shop Smartly',
          description: 'Mark items as purchased and watch your remaining budget update automatically.'
        },
        {
          number: 3,
          icon: 'chart-line',
          iconColor: '#d97948',
          color: 'bg-[#d97948]',
          title: 'Analyze & Improve',
          description: 'Review your shopping analytics and make better decisions for future trips.'
        }
      ],
      benefits: [
        {
          icon: 'boxes-stacked',
          title: 'Smart Sorting',
          description: 'Items are automatically organized into Bulk and Individual categories, making it easy to manage different purchase types.',
          gradient: 'bg-gradient-to-br from-[#c65d2f] to-[#d97948]'
        },
        {
          icon: 'bolt',
          title: 'Lightning Fast',
          description: 'Compact 6.86MB app delivers instant performance. No lag, no loading screens, just smooth operation.',
          gradient: 'bg-gradient-to-br from-[#4a7c2e] to-[#6b7d4f]'
        },
        {
          icon: 'shield-halved',
          title: 'Privacy First',
          description: 'All data stays on your device. No internet required, no accounts needed, no tracking ever.',
          gradient: 'bg-gradient-to-br from-[#2d5016] to-[#4a7c2e]'
        },
        {
          icon: 'hand-holding-dollar',
          title: 'Always Free',
          description: 'No premium tiers, no hidden costs, no subscriptions. Full features available to everyone.',
          gradient: 'bg-gradient-to-br from-[#d97948] to-[#c65d2f]'
        }
      ],
      values: [
        {
          icon: 'lock',
          title: 'Privacy Focused',
          description: 'Your shopping data belongs to you. No cloud sync, no servers, no data collection of any kind.'
        },
        {
          icon: 'universal-access',
          title: 'For Everyone',
          description: 'Simple enough for anyone to use, yet powerful enough for detailed budget management.'
        },
        {
          icon: 'chart-line',
          title: 'Constantly Improving',
          description: 'Regular updates bring new features and improvements based on real user feedback.'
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
    },
    downloadApp() {
      window.open('https://drive.google.com/file/d/1KLNlmLFriu1L4fdSkws52cjSI0Y2DrGI/view?usp=drive_link', '_blank')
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

/* Prevent text overflow */
h1, h2, h3, h4, h5, h6 {
  overflow-wrap: break-word;
  word-wrap: break-word;
}

/* Ensure proper spacing on mobile */
@media (max-width: 640px) {
  .container {
    overflow-x: hidden;
  }
}
</style>