<template>
  <transition name="modal-fade">
    <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <!-- Enhanced Backdrop with animated gradient -->
      <div 
        class="absolute inset-0 bg-gradient-to-br from-[#2d5016]/75 via-[#2d5016]/65 to-[#4a7c2e]/75 backdrop-blur-md"
        @click="closeModal"
      ></div>

      <!-- Modal Container -->
      <div class="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden modal-content border border-[#4a7c2e]/20">
        
        <!-- Elegant gradient background -->
        <div class="absolute inset-0 bg-gradient-to-br from-[#fefae0]/95 via-white to-[#fefae0]/95"></div>
        
        <!-- Subtle decorative elements -->
        <div class="absolute inset-0 overflow-hidden opacity-5">
          <div class="absolute -top-20 -right-20 w-64 h-64 bg-[#c65d2f] rounded-full blur-3xl animate-float"></div>
          <div class="absolute -bottom-20 -left-20 w-56 h-56 bg-[#4a7c2e] rounded-full blur-3xl animate-float-delayed"></div>
        </div>

        <!-- Close button - Refined design -->
        <button
          @click="closeModal"
          class="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-9 h-9 sm:w-10 sm:h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-md group backdrop-blur-sm border border-[#2d5016]/10"
          aria-label="Close modal"
        >
          <svg class="w-4 h-4 text-[#2d5016] group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Content -->
        <div class="relative z-10 px-4 py-4 sm:px-8 sm:py-5.5 md:px-9.5 md:py-7 lg:px-12.5 lg:py-8">
          
          <!-- Professional Header with Logo -->
          <div class="text-center mb-3">
            <!-- Company Logo Area -->
            <div class="flex justify-center mb-2.5">
              <div class="relative w-14 h-14 sm:w-16 sm:h-16">
                <!-- Logo background with gradient -->
                <div class="absolute inset-0 bg-gradient-to-br from-[#c65d2f] to-[#d97948] rounded-2xl shadow-lg transform rotate-6"></div>
                <div class="absolute inset-0 bg-gradient-to-br from-[#c65d2f] via-[#d97948] to-[#c65d2f] rounded-2xl flex items-center justify-center shadow-xl">
                  <!-- Cart/Shopping icon representing grocery app -->
                  <svg class="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <h2 class="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-[#2d5016] mb-1.5 leading-tight tracking-tight">
              Platform Availability Notice
            </h2>
            
            <!-- Professional divider -->
            <div class="flex justify-center items-center mt-2 mb-1">
              <div class="h-px w-12 bg-gradient-to-r from-transparent to-[#c65d2f]"></div>
              <div class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mx-2.5"></div>
              <div class="h-px w-12 bg-gradient-to-l from-transparent to-[#4a7c2e]"></div>
            </div>
            
            <p class="text-[10px] sm:text-xs text-[#2d5016]/70 font-semibold tracking-wide uppercase">iOS Users</p>
          </div>

          <!-- Professional Message Box -->
          <div class="space-y-2 mb-4">
            <div class="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-[#2d5016]/10 shadow-sm">
              <p class="text-xs sm:text-sm md:text-base text-[#2d5016] font-semibold leading-relaxed text-center">
                We sincerely apologize for any inconvenience. Our application is currently available exclusively on the 
                <span class="font-black text-[#4a7c2e]">Android platform</span>.
              </p>
            </div>

            <p class="text-[10px] sm:text-xs md:text-sm text-[#2d5016]/75 leading-relaxed text-center px-2 font-medium">
              Our development team is diligently working to bring the iOS version to the App Store. We appreciate your patience and understanding as we ensure the highest quality experience for all users.
            </p>
          </div>

          <!-- Platform Cards with Images -->
          <div class="grid sm:grid-cols-2 gap-2.5 mb-5">
            
            <!-- Android Available Card -->
            <div class="group bg-gradient-to-br from-white to-[#4a7c2e]/5 rounded-xl p-3.5 border border-[#4a7c2e]/20 hover:border-[#4a7c2e]/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div class="flex items-start gap-3">
                <!-- Android Icon as "image" -->
                <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#4a7c2e] to-[#5d9939] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
                  <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.81 10.81 0 0 0 1 18h22a10.81 10.81 0 0 0-5.4-8.52M7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5m10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-0.5">
                    <h3 class="text-sm sm:text-base font-black text-[#2d5016]">Available Now</h3>
                    <span class="px-2 py-0.5 bg-[#4a7c2e] text-white text-[10px] font-bold rounded-full uppercase tracking-wide">Live</span>
                  </div>
                  <p class="text-xs text-[#2d5016]/70 leading-relaxed font-medium">Download today on Android devices</p>
                </div>
              </div>
            </div>

            <!-- iOS Coming Soon Card -->
            <div class="group bg-gradient-to-br from-white to-[#c65d2f]/5 rounded-xl p-3.5 border border-[#c65d2f]/20 hover:border-[#c65d2f]/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div class="flex items-start gap-3">
                <!-- iOS Icon as "image" -->
                <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#c65d2f] to-[#d97948] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
                  <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-0.5">
                    <h3 class="text-sm sm:text-base font-black text-[#2d5016]">In Development</h3>
                    <span class="px-2 py-0.5 bg-[#c65d2f] text-white text-[10px] font-bold rounded-full uppercase tracking-wide">Soon</span>
                  </div>
                  <p class="text-xs text-[#2d5016]/70 leading-relaxed font-medium">Coming to the App Store</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Professional CTA Button -->
          <button
            @click="closeModal"
            class="w-full bg-gradient-to-r from-[#2d5016] via-[#4a7c2e] to-[#2d5016] bg-size-200 hover:bg-pos-100 text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 flex items-center justify-center gap-2 group relative overflow-hidden"
          >
            <span class="relative z-10">I Understand</span>
            <svg class="w-3.5 h-3.5 relative z-10 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            
            <!-- Button shine effect -->
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </button>

          <!-- Professional Footer -->
          <div class="mt-3 pt-3 border-t border-[#2d5016]/10">
            <div class="flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[10px] text-[#2d5016]/60 font-medium">
           
              <span class="text-[#2d5016]/50">Thank you for your patience</span>
            </div>
          </div>
        </div>

        <!-- Professional bottom accent -->
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4a7c2e] via-[#c65d2f] to-[#4a7c2e]"></div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'ApologyModal',
  data() {
    return {
      isOpen: true
    }
  },
  mounted() {
    if (this.isOpen) {
      document.body.style.overflow = 'hidden'
    }
  },
  beforeUnmount() {
    document.body.style.overflow = 'unset'
  },
  methods: {
    closeModal() {
      this.isOpen = false
      document.body.style.overflow = 'unset'
      this.$emit('close')
    }
  },
  watch: {
    isOpen(newVal) {
      document.body.style.overflow = newVal ? 'hidden' : 'unset'
    }
  }
}
</script>

<style scoped>
/* Modal transitions */
.modal-fade-enter-active {
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal-content {
  animation: modalSlideUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-fade-leave-active .modal-content {
  animation: modalSlideDown 0.3s cubic-bezier(0.4, 0, 1, 1);
}

@keyframes modalSlideUp {
  from {
    transform: translateY(50px) scale(0.96);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

@keyframes modalSlideDown {
  from {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  to {
    transform: translateY(30px) scale(0.98);
    opacity: 0;
  }
}

/* Floating animations */
@keyframes float {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(25px, -25px) rotate(90deg);
  }
  66% {
    transform: translate(-15px, 15px) rotate(180deg);
  }
}

@keyframes float-delayed {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(-25px, 25px) rotate(-90deg);
  }
  66% {
    transform: translate(15px, -15px) rotate(-180deg);
  }
}

.animate-float {
  animation: float 25s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 30s ease-in-out infinite;
}

/* Button gradient animation */
.bg-size-200 {
  background-size: 200% 100%;
}

.bg-pos-100 {
  background-position: 100% 0;
}

/* Backdrop blur enhancement */
.backdrop-blur-md {
  backdrop-filter: blur(12px);
}

.backdrop-blur-sm {
  backdrop-filter: blur(8px);
}
</style>