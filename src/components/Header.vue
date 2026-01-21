<template>
  <header 
    class="fixed w-full top-0 z-50 transition-all duration-300"
    :class="{ 
      'bg-white shadow-md': isSticky, 
      'bg-white shadow-sm': !isSticky 
    }"
  >
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <nav class="flex justify-between items-center h-16 md:h-20">
        <!-- Logo -->
        <a 
          href="#" 
          class="flex items-center gap-2 md:gap-3 flex-shrink-0 hover:opacity-80 transition-opacity duration-300"
          @click.prevent="scrollToTop"
        >
          <i class="fas fa-shopping-basket text-[#c65d2f] text-2xl md:text-3xl"></i>
          <span class="font-bold text-lg md:text-xl text-[#2d5016]">
            Grocery<span class="text-[#c65d2f]">Escort</span>
          </span>
        </a>

        <!-- Desktop Navigation - Centered -->
        <ul class="hidden md:flex items-center space-x-1 lg:space-x-2">
          <li v-for="link in navLinks" :key="link.id">
            <a 
              :href="`#${link.id}`" 
              class="px-4 lg:px-5 py-2 font-semibold text-sm lg:text-base text-[#2d5016]/80 hover:text-[#c65d2f] transition-colors duration-300 border-b-2 border-transparent hover:border-[#c65d2f]"
              @click.prevent="smoothScroll(link.id)"
            >
              {{ link.text }}
            </a>
          </li>
        </ul>

        <!-- CTA Button (Desktop) -->
        <button
          @click="downloadApp"
          class="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 lg:px-5 lg:py-2 bg-gradient-to-r from-[#c65d2f] to-[#d97948] text-white font-semibold text-sm lg:text-base rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex-shrink-0"
        >
          <i class="fab fa-android text-base lg:text-lg"></i>
          <span>Download</span>
        </button>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMobileMenu"
          class="md:hidden relative w-10 h-10 rounded-lg hover:bg-gray-50 transition-all duration-300 focus:outline-none flex-shrink-0"
          aria-label="Toggle menu"
        >
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-5 h-4 flex flex-col justify-between">
              <span 
                class="w-full h-0.5 bg-[#2d5016] rounded-full transition-all duration-300"
                :class="{ 'rotate-45 translate-y-1.5': isMobileMenuOpen }"
              ></span>
              <span 
                class="w-full h-0.5 bg-[#2d5016] rounded-full transition-all duration-300"
                :class="{ 'opacity-0': isMobileMenuOpen }"
              ></span>
              <span 
                class="w-full h-0.5 bg-[#2d5016] rounded-full transition-all duration-300"
                :class="{ '-rotate-45 -translate-y-1.5': isMobileMenuOpen }"
              ></span>
            </div>
          </div>
        </button>
      </nav>
    </div>

    <!-- Mobile Navigation -->
    <transition name="mobile-menu">
      <div 
        v-if="isMobileMenuOpen"
        class="md:hidden fixed inset-0 bg-white z-40"
        style="top: 64px;"
      >
        <div class="container mx-auto px-6 py-6 h-full flex flex-col">
          <!-- Navigation Links -->
          <ul class="flex-1 flex flex-col space-y-1">
            <li 
              v-for="(link, index) in navLinks" 
              :key="link.id"
              class="transform transition-all duration-300"
              :style="{ transitionDelay: `${index * 50}ms` }"
            >
              <a 
                :href="`#${link.id}`" 
                class="block px-4 py-3 font-semibold text-base text-[#2d5016]/80 hover:text-[#c65d2f] hover:bg-gray-50 rounded-lg transition-all duration-300"
                @click.prevent="smoothScroll(link.id)"
              >
                {{ link.text }}
              </a>
            </li>
          </ul>

          <!-- Mobile CTA Section -->
          <div class="pt-6 pb-safe space-y-4 border-t border-gray-200">
            <button
              @click="downloadApp"
              class="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c65d2f] to-[#d97948] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <i class="fab fa-android"></i>
              Download for Android
            </button>
            
            <p class="text-xs text-[#2d5016]/60 text-center font-medium">
              100% Free • No Hidden Fees
            </p>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      isSticky: false,
      isMobileMenuOpen: false,
      navLinks: [
        { id: 'about', text: 'About' },
        { id: 'features', text: 'Features' },
        { id: 'guide', text: 'Guide' },
        { id: 'contact', text: 'Contact' },
        { id: 'faq', text: 'FAQ' }
      ]
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    window.addEventListener('resize', this.handleResize)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    handleScroll() {
      this.isSticky = window.scrollY > 0
    },
    handleResize() {
      if (window.innerWidth >= 768 && this.isMobileMenuOpen) {
        this.closeMobileMenu()
      }
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
      if (this.isMobileMenuOpen) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
      document.body.style.overflow = ''
    },
    smoothScroll(sectionId) {
      this.closeMobileMenu()
      
      const element = document.getElementById(sectionId)
      if (element) {
        const headerHeight = 80
        const elementPosition = element.offsetTop - headerHeight
        
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        })
      }
    },
    scrollToTop() {
      this.closeMobileMenu()
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    downloadApp() {
      this.closeMobileMenu()
      window.open('https://drive.google.com/file/d/1KLNlmLFriu1L4fdSkws52cjSI0Y2DrGI/view?usp=drive_link', '_blank')
    }
  }
}
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@supports (padding-bottom: env(safe-area-inset-bottom)) {
  .pb-safe {
    padding-bottom: max(1rem, env(safe-area-inset-bottom));
  }
}
</style>