<template>
  <section id="guide" class="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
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
          <span class="text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d2f] uppercase">App Guide</span>
          <div class="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#c65d2f]"></div>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
          How to Use<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]">GroceryEscort</span>
        </h2>
        <p class="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d5016]/60 max-w-2xl mx-auto font-medium leading-relaxed px-4">
          Master smart grocery shopping with our step-by-step visual guide
        </p>
      </div>

      <!-- Guide Steps -->
      <div class="space-y-12 sm:space-y-16 lg:space-y-20">
        
        <!-- Guide Item 1 -->
        <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center fade-in">
          <!-- Content -->
          <div class="space-y-3 sm:space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#c65d2f]/10 rounded-full">
              <div class="w-6 h-6 sm:w-7 sm:h-7 bg-[#c65d2f] text-white rounded-full flex items-center justify-center font-bold text-xs">
                1
              </div>
              <span class="text-[#c65d2f] font-bold text-xs uppercase tracking-wide">Getting Started</span>
            </div>
            
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d5016] leading-tight">
              Create Your Shopping List
            </h3>
            
            <p class="text-sm sm:text-base text-[#2d5016]/70 leading-relaxed font-medium">
              Start by adding items to your grocery list. You can add items individually with prices and quantities, or add multiple items in bulk and set their details later while shopping.
            </p>
            
            <ul class="space-y-1.5 sm:space-y-2 pt-1 sm:pt-2">
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Add items one by one or in bulk</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Set prices and quantities instantly</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Organize by categories automatically</span>
              </li>
            </ul>
          </div>

          <!-- Image -->
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-br from-[#c65d2f]/10 to-[#4a7c2e]/10 rounded-xl sm:rounded-2xl blur-xl"></div>
            <div class="relative bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl border-b-4 border-[#c65d2f]">
              <img 
                src="/src/img/phone1.png" 
                alt="Create shopping list" 
                class="w-full rounded-lg sm:rounded-xl"
              >
            </div>
          </div>
        </div>

        <!-- Guide Item 2 -->
        <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center fade-in">
          <!-- Content -->
          <div class="space-y-3 sm:space-y-4 lg:order-2">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#c65d2f]/10 rounded-full">
              <div class="w-6 h-6 sm:w-7 sm:h-7 bg-[#c65d2f] text-white rounded-full flex items-center justify-center font-bold text-xs">
                2
              </div>
              <span class="text-[#c65d2f] font-bold text-xs uppercase tracking-wide">While Shopping</span>
            </div>
            
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d5016] leading-tight">
              Track Your Budget Live
            </h3>
            
            <p class="text-sm sm:text-base text-[#2d5016]/70 leading-relaxed font-medium">
              Watch your total spending update in real-time as you shop. No more checkout surprises! Tap on "Total Cost" to see a detailed breakdown of individual and bulk items.
            </p>
            
            <ul class="space-y-1.5 sm:space-y-2 pt-1 sm:pt-2">
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Real-time total cost calculation</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Detailed cost breakdown view</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Stay within budget effortlessly</span>
              </li>
            </ul>
          </div>

          <!-- Image -->
          <div class="relative lg:order-1">
            <div class="absolute inset-0 bg-gradient-to-br from-[#4a7c2e]/10 to-[#c65d2f]/10 rounded-xl sm:rounded-2xl blur-xl"></div>
            <div class="relative bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl border-b-4 border-[#4a7c2e]">
              <img 
                src="/src/img/phone3.png" 
                alt="Track your budget" 
                class="w-full rounded-lg sm:rounded-xl"
              >
            </div>
          </div>
        </div>

        <!-- Guide Item 3 -->
        <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center fade-in">
          <!-- Content -->
          <div class="space-y-3 sm:space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#c65d2f]/10 rounded-full">
              <div class="w-6 h-6 sm:w-7 sm:h-7 bg-[#c65d2f] text-white rounded-full flex items-center justify-center font-bold text-xs">
                3
              </div>
              <span class="text-[#c65d2f] font-bold text-xs uppercase tracking-wide">Review & Analyze</span>
            </div>
            
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d5016] leading-tight">
              View Purchase History
            </h3>
            
            <p class="text-sm sm:text-base text-[#2d5016]/70 leading-relaxed font-medium">
              Access your complete purchase history with timestamps and prices. Review what you bought, when you bought it, and how much you spent to make smarter decisions next time.
            </p>
            
            <ul class="space-y-1.5 sm:space-y-2 pt-1 sm:pt-2">
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Complete purchase records</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Timestamps and price tracking</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Identify spending patterns</span>
              </li>
            </ul>
          </div>

          <!-- Image -->
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-br from-[#c65d2f]/10 to-[#4a7c2e]/10 rounded-xl sm:rounded-2xl blur-xl"></div>
            <div class="relative bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl border-b-4 border-[#d97948]">
              <img 
                src="/src/img/phone4.png" 
                alt="Purchase history" 
                class="w-full rounded-lg sm:rounded-xl"
              >
            </div>
          </div>
        </div>

        <!-- Guide Item 4 -->
        <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center fade-in">
          <!-- Content -->
          <div class="space-y-3 sm:space-y-4 lg:order-2">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#c65d2f]/10 rounded-full">
              <div class="w-6 h-6 sm:w-7 sm:h-7 bg-[#c65d2f] text-white rounded-full flex items-center justify-center font-bold text-xs">
                4
              </div>
              <span class="text-[#c65d2f] font-bold text-xs uppercase tracking-wide">Analytics</span>
            </div>
            
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d5016] leading-tight">
              Analyze Your Spending
            </h3>
            
            <p class="text-sm sm:text-base text-[#2d5016]/70 leading-relaxed font-medium">
              Get visual insights into your grocery spending with detailed analytics. View weekly, monthly, and yearly breakdowns to understand your spending patterns and set better budget goals.
            </p>
            
            <ul class="space-y-1.5 sm:space-y-2 pt-1 sm:pt-2">
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Weekly, monthly & yearly reports</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Visual charts and graphs</span>
              </li>
              <li class="flex items-start gap-2">
                <div class="w-4 h-4 sm:w-5 sm:h-5 bg-[#4a7c2e] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fas fa-check text-white text-xs"></i>
                </div>
                <span class="text-xs sm:text-sm text-[#2d5016]/80 font-medium">Budget vs actual comparison</span>
              </li>
            </ul>
          </div>

          <!-- Image -->
          <div class="relative lg:order-1">
            <div class="absolute inset-0 bg-gradient-to-br from-[#4a7c2e]/10 to-[#c65d2f]/10 rounded-xl sm:rounded-2xl blur-xl"></div>
            <div class="relative bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl border-b-4 border-[#6b7d4f]">
              <img 
                src="/src/img/phone2.png" 
                alt="Budget analytics" 
                class="w-full rounded-lg sm:rounded-xl"
              >
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AppGuide',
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