<template>
  <section class="relative min-h-screen flex items-center overflow-hidden bg-white">
    
    <!-- Background Image with Backdrop Filter -->
    <div 
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: `url(${bgImage})` }"
    >
      <div class="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>
    </div>

    <!-- Animated Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-16 right-8 w-52 h-52 md:w-80 md:h-80 bg-[#6b7d4f] rounded-full blur-3xl"></div>
      <div class="absolute bottom-16 left-8 w-64 h-64 md:w-96 md:h-96 bg-[#d97948] rounded-full blur-3xl"></div>
    </div>

    <!-- Desktop Layout -->
    <div class="hidden lg:block w-full relative z-10">
      <div class="container mx-auto px-10 xl:px-12 max-w-7xl py-16">
        <div class="grid grid-cols-2 gap-12 xl:gap-20 items-center">
          
          <!-- Left Content -->
          <div class="space-y-8">
            <!-- Badge (kept empty as original) -->
            <div class="inline-flex items-center gap-2 px-4 py-1.5 "></div>
            
            <!-- Headline -->
            <div class="space-y-5">
              <h1 class="text-5xl xl:text-6xl font-bold leading-tight text-[#2d5016] tracking-tight">
                Smart Shopping<br />
                <span class="text-[#c65d2f]">Starts Here</span>
              </h1>
              
              <p class="text-base text-[#2d5016]/70 leading-relaxed max-w-xl font-medium">
                Never overspend, forget items, or lose track of your budget again! Grocery Escort is your personal shopping sidekick that makes grocery trips effortless.
              </p>
            </div>

            <!-- CTA Buttons -->
            <div class="flex items-center gap-3 pt-1.5">
              <button 
                @click="downloadApp"
                class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#c65d2f] to-[#d97948] text-white font-bold text-base rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden"
              >
                <span class="absolute inset-0 bg-gradient-to-r from-[#d97948] to-[#c65d2f] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <i class="fab fa-android text-xl relative z-10"></i>
                <span class="relative z-10">Download App</span>
                <i class="fas fa-arrow-right text-sm relative z-10 group-hover:translate-x-2 transition-transform duration-300"></i>
              </button>
              
              <a 
                href="#about"
                class="inline-flex items-center gap-2 px-6 py-4 text-[#2d5016] font-semibold text-base rounded-xl border-2 border-[#4a7c2e]/10 hover:border-[#4a7c2e]/30 hover:bg-[#fefae0] transition-all duration-300"
              >
                <span>Learn More</span>
                <i class="fas fa-arrow-right text-xs"></i>
              </a>
            </div>

            <!-- Stats -->
            <div class="flex items-center gap-8 pt-6 border-t border-[#2d5016]/10">
              <div>
                <div class="text-3xl font-bold text-[#2d5016]">100%</div>
                <div class="text-xs text-[#2d5016]/60 mt-0.5 font-medium">Free</div>
              </div>
              <div>
                <div class="text-3xl font-bold text-[#2d5016]">6.86MB</div>
                <div class="text-xs text-[#2d5016]/60 mt-0.5 font-medium">Lightweight</div>
              </div>
              <div>
                <div class="text-3xl font-bold text-[#2d5016]">Offline</div>
                <div class="text-xs text-[#2d5016]/60 mt-0.5 font-medium">Works Anywhere</div>
              </div>
            </div>
          </div>

          <!-- Right Content - 3D Carousel -->
          <div class="relative">
            <!-- Gradient orbs -->
            <div class="absolute top-1/4 -right-10 w-52 h-52 bg-gradient-to-bl from-[#c65d2f]/20 via-transparent to-transparent rounded-full blur-3xl"></div>
            <div class="absolute bottom-1/4 -left-10 w-52 h-52 bg-gradient-to-tr from-[#4a7c2e]/20 via-transparent to-transparent rounded-full blur-3xl"></div>
            
            <!-- 3D Carousel Container -->
            <div class="relative z-10">
              <div class="relative h-96 flex items-center justify-center">
                <!-- Left Image -->
                <div 
                  :key="`left-${currentIndex}`"
                  class="absolute left-0 w-40 transition-all duration-700 ease-out transform -translate-x-6 scale-75 opacity-40 z-10 p-2 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl border-2 border-white"
                  style="filter: blur(1px);"
                >
                  <div class="relative overflow-hidden rounded-xl border-2 border-[#2d5016]/10">
                    <img 
                      :src="carouselImages[(currentIndex - 1 + carouselImages.length) % carouselImages.length]" 
                      alt="Previous App Screen" 
                      class="w-full"
                    >
                    <div class="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
                  </div>
                </div>

                <!-- Center Image (Main) -->
                <div 
                  :key="`center-${currentIndex}`"
                  class="absolute left-1/2 transform -translate-x-1/2 w-64 transition-all duration-700 ease-out scale-100 z-20 p-3 bg-gradient-to-br from-white via-gray-50 to-white rounded-2xl shadow-2xl border-4 border-white hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:scale-105"
                >
                  <div class="relative overflow-hidden rounded-xl border-2 border-[#2d5016]/15 shadow-inner">
                    <img 
                      :src="carouselImages[currentIndex]" 
                      alt="GroceryEscort App" 
                      class="w-full transition-transform duration-500"
                    >
                    <div class="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/5 pointer-events-none"></div>
                  </div>
                  <!-- Professional Frame accent -->
                  <div class="absolute -inset-1 bg-gradient-to-br from-[#c65d2f]/20 via-transparent to-[#4a7c2e]/20 rounded-2xl -z-10 blur-xl"></div>
                </div>

                <!-- Right Image -->
                <div 
                  :key="`right-${currentIndex}`"
                  class="absolute right-0 w-40 transition-all duration-700 ease-out transform translate-x-6 scale-75 opacity-40 z-10 p-2 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl border-2 border-white"
                  style="filter: blur(1px);"
                >
                  <div class="relative overflow-hidden rounded-xl border-2 border-[#2d5016]/10">
                    <img 
                      :src="carouselImages[(currentIndex + 1) % carouselImages.length]" 
                      alt="Next App Screen" 
                      class="w-full"
                    >
                    <div class="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
                  </div>
                </div>

                <!-- Carousel Indicators -->
                <div class="absolute bottom-[-30px] left-1/2 transform -translate-x-1/2 flex gap-2 z-30 bg-white/80 backdrop-blur-sm px-5 py-2 rounded-full shadow-lg border border-[#2d5016]/10">
                  <button 
                    v-for="(img, idx) in carouselImages" 
                    :key="idx"
                    @click="goToSlide(idx)"
                    class="transition-all duration-300 hover:scale-110"
                    :class="idx === currentIndex ? 'w-6 h-2 bg-gradient-to-r from-[#c65d2f] to-[#d97948] rounded-full shadow-md' : 'w-2 h-2 bg-[#2d5016]/30 rounded-full hover:bg-[#2d5016]/50'"
                  ></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature Grid -->
        <div class="grid grid-cols-3 gap-6 mt-20">
          <div class="group p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[#c65d2f]">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <i class="fas fa-chart-line text-white text-lg"></i>
            </div>
            <h3 class="text-xl font-bold text-[#2d5016] mb-2 leading-tight">Budget Tracking</h3>
            <p class="text-sm text-[#2d5016]/70 leading-relaxed">Real-time spending monitor</p>
          </div>

          <div class="group p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[#c65d2f]">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <i class="fas fa-list-check text-white text-lg"></i>
            </div>
            <h3 class="text-xl font-bold text-[#2d5016] mb-2 leading-tight">Smart Lists</h3>
            <p class="text-sm text-[#2d5016]/70 leading-relaxed">Organized shopping made easy</p>
          </div>

          <div class="group p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[#c65d2f]">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <i class="fas fa-plane text-white text-lg"></i>
            </div>
            <h3 class="text-xl font-bold text-[#2d5016] mb-2 leading-tight">Fully Offline</h3>
            <p class="text-sm text-[#2d5016]/70 leading-relaxed">Works without internet</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Layout -->
    <div class="block lg:hidden w-full relative z-10">
      <div class="container mx-auto px-5 py-20">
        <div class="space-y-10">
          
          <!-- Mobile Content -->
          <div class="space-y-6 text-center">
            <!-- Badge -->
            <div class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#c65d2f]/10 rounded-full">
              <span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full animate-pulse"></span>
              <span class="text-xs font-bold tracking-wider text-[#c65d2f] uppercase">Smart Grocery Management</span>
            </div>
            
            <!-- Headline -->
            <div class="space-y-3">
              <h1 class="text-3xl sm:text-4xl font-bold leading-tight text-[#2d5016] tracking-tight px-3">
                Smart Shopping<br />
                <span class="text-[#c65d2f]">Starts Here</span>
              </h1>
              
              <p class="text-base text-[#2d5016]/70 leading-relaxed max-w-md mx-auto font-medium px-3">
                Never overspend, forget items, or lose track of your budget again! Grocery Escort is your personal shopping sidekick that makes grocery trips effortless.
              </p>
            </div>

            <!-- Mobile Carousel -->
            <div class="relative py-6 h-80">
              <div class="relative h-full flex items-center justify-center">
                <!-- Center Image (Main) -->
                <div 
                  :key="`mobile-center-${currentIndex}`"
                  class="absolute left-1/2 transform -translate-x-1/2 w-52 transition-all duration-700 ease-out z-20 p-2 bg-gradient-to-br from-white via-gray-50 to-white rounded-2xl shadow-2xl border-2 border-white"
                >
                  <div class="relative overflow-hidden rounded-xl border-2 border-[#2d5016]/15 shadow-inner">
                    <img 
                      :src="carouselImages[currentIndex]" 
                      alt="GroceryEscort App" 
                      class="w-full"
                    >
                    <div class="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/5 pointer-events-none"></div>
                  </div>
                  <!-- Professional Frame accent -->
                  <div class="absolute -inset-1 bg-gradient-to-br from-[#c65d2f]/20 via-transparent to-[#4a7c2e]/20 rounded-2xl -z-10 blur-lg"></div>
                </div>

                <!-- Left Image (Peek) -->
                <div 
                  :key="`mobile-left-${currentIndex}`"
                  class="absolute left-0 w-28 transition-all duration-700 ease-out transform -translate-x-3 scale-75 opacity-30 z-10 p-1.5 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-xl border-2 border-white"
                  style="filter: blur(2px);"
                >
                  <div class="relative overflow-hidden rounded-lg border border-[#2d5016]/10">
                    <img 
                      :src="carouselImages[(currentIndex - 1 + carouselImages.length) % carouselImages.length]" 
                      alt="Previous" 
                      class="w-full"
                    >
                  </div>
                </div>

                <!-- Right Image (Peek) -->
                <div 
                  :key="`mobile-right-${currentIndex}`"
                  class="absolute right-0 w-28 transition-all duration-700 ease-out transform translate-x-3 scale-75 opacity-30 z-10 p-1.5 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-xl border-2 border-white"
                  style="filter: blur(2px);"
                >
                  <div class="relative overflow-hidden rounded-lg border border-[#2d5016]/10">
                    <img 
                      :src="carouselImages[(currentIndex + 1) % carouselImages.length]" 
                      alt="Next" 
                      class="w-full"
                    >
                  </div>
                </div>

                <!-- Mobile Indicators -->
                <div class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 flex gap-1.5 z-30 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg border border-[#2d5016]/10">
                  <button 
                    v-for="(img, idx) in carouselImages" 
                    :key="idx"
                    @click="goToSlide(idx)"
                    class="transition-all duration-300 hover:scale-110"
                    :class="idx === currentIndex ? 'w-5 h-2 bg-gradient-to-r from-[#c65d2f] to-[#d97948] rounded-full shadow-md' : 'w-2 h-2 bg-[#2d5016]/30 rounded-full hover:bg-[#2d5016]/50'"
                  ></button>
                </div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col gap-2 max-w-sm mx-auto px-3">
              <button 
                @click="downloadApp"
                class="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c65d2f] to-[#d97948] text-white font-bold text-sm rounded-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden"
              >
                <span class="absolute inset-0 bg-gradient-to-r from-[#d97948] to-[#c65d2f] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <i class="fab fa-android text-base relative z-10"></i>
                <span class="relative z-10">Download App</span>
                <i class="fas fa-arrow-right text-xs relative z-10"></i>
              </button>
              
              <a 
                href="#about"
                class="inline-flex items-center justify-center gap-1.5 px-6 py-3 text-[#2d5016] font-semibold text-sm rounded-lg border-2 border-[#4a7c2e]/10 hover:border-[#4a7c2e]/30 hover:bg-[#fefae0] transition-all duration-300"
              >
                <span>Learn More</span>
                <i class="fas fa-arrow-right text-xs"></i>
              </a>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-5 pt-6 border-t border-[#2d5016]/10 max-w-md mx-auto">
              <div>
                <div class="text-xl sm:text-2xl font-bold text-[#2d5016]">100%</div>
                <div class="text-xs text-[#2d5016]/60 mt-0.5 font-medium">Free</div>
              </div>
              <div>
                <div class="text-xl sm:text-2xl font-bold text-[#2d5016]">6.86MB</div>
                <div class="text-xs text-[#2d5016]/60 mt-0.5 font-medium">Size</div>
              </div>
              <div>
                <div class="text-xl sm:text-2xl font-bold text-[#2d5016]">Offline</div>
                <div class="text-xs text-[#2d5016]/60 mt-0.5 font-medium">Ready</div>
              </div>
            </div>
          </div>

          <!-- Mobile Features -->
          <div class="space-y-5 pt-6">
            <div class="group bg-white rounded-xl p-5 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[#c65d2f]">
              <div class="flex items-start gap-3">
                <div class="w-11 h-11 rounded-lg bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <i class="fas fa-chart-line text-white text-base"></i>
                </div>
                <div>
                  <h3 class="text-base font-bold text-[#2d5016] mb-1.5">Budget Tracking</h3>
                  <p class="text-xs text-[#2d5016]/70 leading-relaxed">Real-time spending monitor</p>
                </div>
              </div>
            </div>

            <div class="group bg-white rounded-xl p-5 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[#c65d2f]">
              <div class="flex items-start gap-3">
                <div class="w-11 h-11 rounded-lg bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <i class="fas fa-list-check text-white text-base"></i>
                </div>
                <div>
                  <h3 class="text-base font-bold text-[#2d5016] mb-1.5">Smart Lists</h3>
                  <p class="text-xs text-[#2d5016]/70 leading-relaxed">Organized shopping made easy</p>
                </div>
              </div>
            </div>

            <div class="group bg-white rounded-xl p-5 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[#c65d2f]">
              <div class="flex items-start gap-3">
                <div class="w-11 h-11 rounded-lg bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <i class="fas fa-plane text-white text-base"></i>
                </div>
                <div>
                  <h3 class="text-base font-bold text-[#2d5016] mb-1.5">Fully Offline</h3>
                  <p class="text-xs text-[#2d5016]/70 leading-relaxed">Works without internet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script>
import bgImage from '@/img/bg.jpg'
import phone1 from '@/img/phone1.png'
import phone2 from '@/img/phone2.png'
import phone3 from '@/img/phone3.png'
import phone4 from '@/img/phone4.png'

export default {
  name: 'Hero',
  data() {
    return {
      bgImage,
      currentIndex: 0,
      carouselImages: [phone1, phone2, phone3, phone4],
      autoplayInterval: null
    }
  },
  mounted() {
    this.startAutoplay()
  },
  beforeUnmount() {
    this.stopAutoplay()
  },
  methods: {
    downloadApp() {
      window.open('https://drive.google.com/file/d/1KLNlmLFriu1L4fdSkws52cjSI0Y2DrGI/view?usp=drive_link', '_blank')
    },
    goToSlide(index) {
      this.currentIndex = index
      this.resetAutoplay()
    },
    startAutoplay() {
      this.autoplayInterval = setInterval(() => {
        this.currentIndex = (this.currentIndex + 1) % this.carouselImages.length
      }, 2500)
    },
    stopAutoplay() {
      if (this.autoplayInterval) {
        clearInterval(this.autoplayInterval)
        this.autoplayInterval = null
      }
    },
    resetAutoplay() {
      this.stopAutoplay()
      this.startAutoplay()
    }
  }
}
</script>

<style scoped>
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 4s ease-in-out infinite;
  animation-delay: 2s;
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
