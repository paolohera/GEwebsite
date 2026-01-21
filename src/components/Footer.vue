<template>
  <footer class="relative bg-[#093304] text-white overflow-hidden">
    <!-- Decorative background elements -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-0 left-0 w-96 h-96 bg-[#c65d2f] rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-0 w-80 h-80 bg-[#4a7c2e] rounded-full blur-3xl"></div>
    </div>

    <div class="container mx-auto px-6 lg:px-16 relative z-10">
      
      <!-- Main Footer Content -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 py-20 border-b border-white/10">
        
        <!-- Brand Section -->
        <div class="lg:col-span-5">
          <a href="#" @click.prevent="scrollToTop" class="inline-flex items-center text-2xl font-black mb-6 group">
            <div class="relative">
              <i class="fas fa-shopping-basket mr-3 text-[#c65d2f] text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"></i>
              <div class="absolute inset-0 bg-[#c65d2f]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span class="text-white">
              Grocery<span class="text-[#c65d2f]">Escort</span>
            </span>
          </a>
          
          <p class="text-white/70 leading-relaxed mb-8 text-base max-w-md">
            Your ultimate smart shopping companion that saves time, money, and stress.
          </p>
          
          <!-- Social Links -->
          <div>
            <h4 class="text-white/50 text-xs font-bold mb-4 tracking-widest uppercase">Connect With Us</h4>
            <div class="flex gap-3">
              <a 
                v-for="social in socialLinks" 
                :key="social.icon" 
                :href="social.link"
                target="_blank"
                rel="noopener noreferrer"
                class="group relative w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center hover:border-[#c65d2f] transition-all duration-300 overflow-hidden"
              >
                <div class="absolute inset-0 bg-[#c65d2f] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <i :class="social.icon" class="relative z-10 text-base text-white/70 group-hover:text-white transition-colors"></i>
              </a>
            </div>
          </div>
        </div>
        
        <!-- Navigation Sections -->
        <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
          
          <!-- Quick Links -->
          <div>
            <h3 class="text-white text-xs font-bold mb-6 tracking-widest uppercase">Quick Links</h3>
            <ul class="space-y-3">
              <li v-for="link in quickLinks" :key="link.id">
                <a 
                  :href="`#${link.id}`" 
                  class="group inline-flex items-center text-white/60 hover:text-white transition-colors duration-300 text-sm"
                  @click.prevent="smoothScroll(link.id)"
                >
                  <span class="w-0 group-hover:w-2 h-0.5 bg-[#c65d2f] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {{ link.text }}
                </a>
              </li>
            </ul>
          </div>
          
          <!-- Support -->
          <div>
            <h3 class="text-white text-xs font-bold mb-6 tracking-widest uppercase">Support</h3>
            <ul class="space-y-3">
              <li>
                <a 
                  href="#" 
                  @click.prevent="openTermsModal" 
                  class="group inline-flex items-center text-white/60 hover:text-white transition-colors duration-300 text-sm"
                >
                  <span class="w-0 group-hover:w-2 h-0.5 bg-[#c65d2f] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  @click.prevent="openPrivacyModal" 
                  class="group inline-flex items-center text-white/60 hover:text-white transition-colors duration-300 text-sm"
                >
                  <span class="w-0 group-hover:w-2 h-0.5 bg-[#c65d2f] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  @click.prevent="openHelpModal" 
                  class="group inline-flex items-center text-white/60 hover:text-white transition-colors duration-300 text-sm"
                >
                  <span class="w-0 group-hover:w-2 h-0.5 bg-[#c65d2f] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  Help Center
                </a>
              </li>
            </ul>
          </div>
          
          <!-- Download Section -->
          <div>
            <h3 class="text-white text-xs font-bold mb-6 tracking-widest uppercase">Get The App</h3>
            <div class="space-y-3">
              <button 
                @click="downloadApp"
                class="group flex items-center gap-3 px-4 py-3 bg-[#c65d2f] hover:bg-[#b55525] text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-[#c65d2f]/20 w-full text-left"
              >
                <i class="fab fa-android text-lg group-hover:scale-110 transition-transform"></i>
                <div>
                  <div class="text-[10px] opacity-70 uppercase tracking-wide">Get it on</div>
                  <div class="text-sm leading-tight">Android</div>
                </div>
              </button>
              
              <button 
                class="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 text-white/40 font-bold rounded-lg cursor-not-allowed w-full"
                disabled
              >
                <i class="fab fa-apple text-lg"></i>
                <div class="text-left">
                  <div class="text-[10px] uppercase tracking-wide">Download on</div>
                  <div class="text-sm leading-tight">iOS Soon</div>
                </div>
              </button>
            </div>
            
            <div class="mt-6 flex items-start gap-2 p-3 bg-[#4a7c2e]/10 border border-[#4a7c2e]/20 rounded-lg">
              <div class="w-1.5 h-1.5 bg-[#4a7c2e] rounded-full mt-1.5 flex-shrink-0"></div>
              <p class="text-white/70 text-xs leading-relaxed">100% free, no hidden fees or subscriptions</p>
            </div>
          </div>
          
        </div>
      </div>
      
      <!-- Bottom Copyright -->
      <div class="py-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-white/50 text-sm">
            &copy; 2025 GroceryEscort. All rights reserved.
          </p>
          <div class="flex items-center gap-2 text-white/50 text-xs">
            <span class="w-2 h-2 bg-[#4a7c2e] rounded-full animate-pulse"></span>
            <span>Made with care for smarter shopping</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  inject: ['openTermsModal', 'openPrivacyModal', 'openHelpModal'],
  data() {
    return {
      socialLinks: [
        { icon: 'fab fa-facebook-f', link: 'https://www.facebook.com/profile.php?id=61581793184642&mibextid=rS40aB7S9Ucbxw6v' },
        { icon: 'fab fa-instagram', link: 'https://www.instagram.com/groceryescort?igsh=YXoxYW82czg2czV1' },
        { icon: 'fab fa-tiktok', link: 'https://www.tiktok.com/@grocery.escort?_t=ZS-90SGHFKAlb6&_r=1' },
      ],
      quickLinks: [
        { id: 'about', text: 'About' },
        { id: 'features', text: 'Features' },
        { id: 'how-it-works', text: 'How It Works' },
        { id: 'guide', text: 'Guide' },
        { id: 'contact', text: 'Contact' },
        { id: 'faq', text: 'FAQ' }
      ]
    }
  },
  methods: {
    smoothScroll(sectionId) {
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
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    downloadApp() {
      // Redirect to Google Drive link
      window.open('https://drive.google.com/file/d/1KLNlmLFriu1L4fdSkws52cjSI0Y2DrGI/view?usp=drive_link', '_blank')
    }
  }
}
</script>