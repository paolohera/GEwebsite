<template>
  <section id="contact" class="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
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
          <span class="text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d2f] uppercase">Get In Touch</span>
          <div class="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#c65d2f]"></div>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
          Connect With<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]">GroceryEscort</span>
        </h2>
        <p class="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d5016]/60 max-w-2xl mx-auto font-medium leading-relaxed px-4">
          Have questions? We'd love to hear from you. Reach out through any channel
        </p>
      </div>

      <!-- Contact Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16 lg:mb-20">
        <div 
          v-for="(contact, index) in contacts" 
          :key="index"
          class="group fade-in bg-white rounded-lg sm:rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-4"
          :class="[
            index === 0 ? 'border-[#c65d2f]' : 
            index === 1 ? 'border-[#4a7c2e]' : 
            'border-[#d97948]'
          ]"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <!-- Icon Container -->
          <div class="relative inline-flex items-center justify-center mb-3 sm:mb-4 mx-auto">
            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#c65d2f] to-[#d97948] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <i :class="contact.icon" class="text-white text-lg sm:text-xl"></i>
            </div>
          </div>

          <!-- Content -->
          <h3 class="text-base sm:text-lg lg:text-xl font-bold text-[#2d5016] mb-2 text-center leading-tight">
            {{ contact.method }}
          </h3>
          
          <a 
            v-if="contact.link"
            :href="contact.link"
            class="text-xs sm:text-sm text-[#2d5016]/70 hover:text-[#c65d2f] transition-colors duration-300 inline-block text-center w-full mb-3 sm:mb-4 font-medium"
          >
            {{ contact.detail }}
          </a>
          <p 
            v-else
            class="text-xs sm:text-sm text-[#2d5016]/70 text-center mb-3 sm:mb-4 font-medium"
          >
            {{ contact.detail }}
          </p>

          <!-- Social Icons -->
          <div class="flex justify-center gap-1.5 sm:gap-2">
            <a 
              v-for="(social, socialIndex) in contact.social" 
              :key="socialIndex" 
              :href="social.link"
              target="_blank"
              rel="noopener noreferrer"
              class="w-8 h-8 sm:w-10 sm:h-10 bg-[#c65d2f]/10 rounded sm:rounded-lg flex items-center justify-center text-[#c65d2f] text-sm sm:text-base hover:bg-[#c65d2f] hover:text-white hover:scale-110 transition-all duration-300"
            >
              <i :class="social.icon"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Info Section -->
      <div class="fade-in">
        <div class="bg-white rounded-lg sm:rounded-xl p-5 sm:p-6 lg:p-8 shadow-xl border-t-4 sm:border-t-6 border-[#c65d2f] max-w-2xl mx-auto">
          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4">
            <div class="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#c65d2f] to-[#d97948] rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <i class="fas fa-clock text-white text-base sm:text-lg"></i>
            </div>
            <div class="text-center sm:text-left">
              <h3 class="text-base sm:text-lg lg:text-xl font-bold text-[#2d5016] mb-1 sm:mb-2">
                Response Time
              </h3>
              <p class="text-xs sm:text-sm text-[#2d5016]/70 leading-relaxed font-medium">
                We typically respond within 24-48 hours. For urgent matters, please reach out via social media for faster response.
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
  name: 'Contact',
  data() {
    return {
      contacts: [
        {
          icon: 'fas fa-envelope',
          method: 'Email Us',
          detail: 'groceryescort@gmail.com',
          link: 'mailto:groceryescort@gmail.com?subject=Hello%20GroceryEscort&body=Hi%20GroceryEscort%20Team,%0D%0A%0D%0AI%20would%20like%20to%20get%20in%20touch%20regarding...',
          social: [
            { icon: 'fas fa-paper-plane', link: 'mailto:groceryescort@gmail.com?subject=Hello%20GroceryEscort&body=Hi%20GroceryEscort%20Team,%0D%0A%0D%0AI%20would%20like%20to%20get%20in%20touch%20regarding...' }
          ]
        },
        {
          icon: 'fas fa-comment-dots',
          method: 'Social Media',
          detail: 'DM us on our platforms',
          social: [
            { icon: 'fab fa-instagram', link: 'https://www.instagram.com/groceryescort?igsh=YXoxYW82czg2czV1' },
            { icon: 'fab fa-tiktok', link: 'https://www.tiktok.com/@grocery.escort?_t=ZS-90SGHFKAlb6&_r=1' },
            { icon: 'fab fa-facebook-messenger', link: 'https://www.facebook.com/profile.php?id=61581793184642&mibextid=rS40aB7S9Ucbxw6v' } 
          ]
        },
        {
          icon: 'fas fa-headset',
          method: 'Support Center',
          detail: 'Browse FAQs and guides',
          social: [
            { icon: 'fas fa-headphones', link: 'https://www.facebook.com/profile.php?id=61581793184642&mibextid=rS40aB7S9Ucbxw6v' }
          ]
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