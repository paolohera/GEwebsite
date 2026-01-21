<template>
  <section id="testimonials" class="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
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
          <span class="text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d2f] uppercase">Testimonials</span>
          <div class="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#c65d2f]"></div>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2d5016] mb-3 sm:mb-4 leading-tight px-4">
          What Our Users<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]">Say</span>
        </h2>
        <p class="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d5016]/60 max-w-2xl mx-auto font-medium leading-relaxed px-4">
          Real experiences from real shoppers who transformed their grocery trips
        </p>
      </div>

      <!-- Add Testimonial Button -->
      <div class="text-center mb-10 sm:mb-12 fade-in">
        <button
          @click="showForm = !showForm"
          class="group inline-flex items-center gap-1.5 sm:gap-2 px-5 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 bg-gradient-to-r from-[#c65d2f] to-[#d97948] text-white font-bold text-xs sm:text-sm lg:text-base rounded sm:rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden"
        >
          <span class="absolute inset-0 bg-gradient-to-r from-[#d97948] to-[#c65d2f] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          <i class="fas fa-plus text-xs sm:text-sm relative z-10"></i>
          <span class="relative z-10">{{ showForm ? 'Close Form' : 'Share Your Experience' }}</span>
        </button>
      </div>

      <!-- Testimonial Form -->
      <div v-show="showForm" class="mb-12 sm:mb-16 lg:mb-20 fade-in">
        <div class="bg-white rounded-lg sm:rounded-xl p-5 sm:p-6 lg:p-8 shadow-xl border-l-4 sm:border-l-6 border-[#c65d2f]">
          <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2d5016] mb-4 sm:mb-6">Share Your Experience</h3>
          
          <form @submit.prevent="submitTestimonial" class="space-y-3 sm:space-y-4">
            <!-- Desktop: Two columns for name/email and role/rating -->
            <div class="hidden md:grid md:grid-cols-2 md:gap-4">
              <!-- Left Column -->
              <div class="space-y-3 sm:space-y-4">
                <!-- Name Input -->
                <div>
                  <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Your Name</label>
                  <input
                    v-model="newTestimonial.name"
                    type="text"
                    required
                    placeholder="e.g., John D."
                    class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium"
                  >
                </div>

                <!-- Email Input -->
                <div>
                  <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Email Address</label>
                  <input
                    v-model="newTestimonial.email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium"
                  >
                </div>
              </div>

              <!-- Right Column -->
              <div class="space-y-3 sm:space-y-4">
                <!-- Role Input -->
                <div>
                  <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Your Role</label>
                  <input
                    v-model="newTestimonial.role"
                    type="text"
                    required
                    placeholder="e.g., Regular User, Student, etc."
                    class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium"
                  >
                </div>

                <!-- Star Rating -->
                <div>
                  <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-2">Rating</label>
                  <div class="flex gap-1">
                    <button
                      v-for="star in 5"
                      :key="star"
                      type="button"
                      @click="newTestimonial.rating = star"
                      class="text-xl sm:text-2xl transition-all duration-300 hover:scale-110"
                      :class="star <= newTestimonial.rating ? 'text-[#c65d2f]' : 'text-gray-300'"
                    >
                      <i class="fas fa-star"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mobile: Vertical layout -->
            <div class="md:hidden space-y-3 sm:space-y-4">
              <!-- Name Input -->
              <div>
                <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Your Name</label>
                <input
                  v-model="newTestimonial.name"
                  type="text"
                  required
                  placeholder="e.g., John D."
                  class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium"
                >
              </div>

              <!-- Email Input -->
              <div>
                <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Email Address</label>
                <input
                  v-model="newTestimonial.email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium"
                >
              </div>

              <!-- Role Input -->
              <div>
                <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Your Role</label>
                <input
                  v-model="newTestimonial.role"
                  type="text"
                  required
                  placeholder="e.g., Regular User, Student, etc."
                  class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium"
                >
              </div>

              <!-- Star Rating -->
              <div>
                <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-2">Rating</label>
                <div class="flex gap-1">
                  <button
                    v-for="star in 5"
                    :key="star"
                    type="button"
                    @click="newTestimonial.rating = star"
                    class="text-xl sm:text-2xl transition-all duration-300 hover:scale-110"
                    :class="star <= newTestimonial.rating ? 'text-[#c65d2f]' : 'text-gray-300'"
                  >
                    <i class="fas fa-star"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Testimonial Text -->
            <div>
              <label class="block text-xs sm:text-sm font-bold text-[#2d5016] mb-1.5">Your Testimonial</label>
              <textarea
                v-model="newTestimonial.content"
                required
                rows="3"
                placeholder="Share your experience with GroceryEscort..."
                class="w-full px-3 py-2 rounded border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none transition-colors duration-300 text-xs sm:text-sm font-medium resize-none"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full py-2.5 sm:py-3 bg-gradient-to-r from-[#4a7c2e] to-[#6b7d4f] text-white font-bold text-xs sm:text-sm rounded sm:rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isSubmitting ? 'Submitting...' : 'Submit Testimonial' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-8 sm:py-12">
        <div class="inline-block w-8 h-8 sm:w-10 sm:h-10 border-4 border-[#c65d2f] border-t-transparent rounded-full animate-spin"></div>
        <p class="text-xs sm:text-sm text-[#2d5016]/70 font-medium mt-3">Loading testimonials...</p>
      </div>

      <!-- Testimonials Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
        <div 
          v-for="(testimonial, index) in displayedTestimonials" 
          :key="testimonial.id"
          class="fade-in relative group"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <!-- Accent top border -->
          <div class="absolute -top-1 left-0 right-0 h-1 bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]"></div>
          
          <!-- Main card -->
          <div class="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-7 shadow-xl border border-gray-100 h-full flex flex-col">
            
            <!-- Top Section: Stars and Icon -->
            <div class="flex items-start justify-between gap-3 mb-4 sm:mb-5">
              <div class="flex gap-1">
                <i v-for="n in 5" :key="n" :class="n <= testimonial.rating ? 'fas fa-star' : 'far fa-star'" class="text-[#c65d2f] text-xs"></i>
              </div>
              <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#c65d2f]/15 to-[#d97948]/15 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-quote-left text-xl sm:text-2xl text-[#c65d2f]/40"></i>
              </div>
            </div>

            <!-- Quote Text -->
            <p class="text-xs sm:text-sm lg:text-base text-[#2d5016]/85 leading-relaxed font-medium mb-6 sm:mb-7 flex-grow">
              {{ testimonial.content }}
            </p>

            <!-- Separator line -->
            <div class="h-px bg-gradient-to-r from-[#c65d2f]/30 via-[#c65d2f]/60 to-transparent mb-6 sm:mb-7"></div>

            <!-- User Info -->
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#c65d2f] to-[#d97948] rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-md flex-shrink-0">
                {{ getInitials(testimonial.name) }}
              </div>
              <div class="min-w-0 flex-1">
                <h4 class="text-xs sm:text-sm font-bold text-[#2d5016] truncate">{{ testimonial.name }}</h4>
                <p class="text-xs text-[#c65d2f] font-semibold truncate">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div 
          v-if="displayedTestimonials.length === 0"
          class="col-span-full fade-in"
        >
          <div class="absolute -top-1 left-0 right-0 h-1 bg-gradient-to-r from-[#c65d2f] via-[#d97948] to-[#c65d2f]"></div>
          <div class="bg-white rounded-xl sm:rounded-2xl p-8 sm:p-10 lg:p-12 shadow-xl border border-gray-100 text-center">
            <div class="w-16 h-16 sm:w-18 sm:h-18 bg-gradient-to-br from-[#c65d2f]/15 to-[#d97948]/15 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5">
              <i class="fas fa-comments text-2xl sm:text-3xl text-[#c65d2f]"></i>
            </div>
            <h3 class="text-xl sm:text-2xl font-bold text-[#2d5016] mb-2">No Testimonials Yet</h3>
            <p class="text-xs sm:text-sm text-[#2d5016]/70 font-medium">Be the first to share your experience!</p>
          </div>
        </div>
      </div>

      <!-- Success Message -->
      <div
        v-if="showSuccess"
        class="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 bg-[#4a7c2e] text-white px-4 sm:px-6 py-2 sm:py-3 rounded sm:rounded-lg shadow-2xl z-50 font-bold text-xs sm:text-sm flex items-center gap-1.5"
      >
        <i class="fas fa-check-circle"></i>
        Thank you for your testimonial!
      </div>

      <!-- Error Message -->
      <div
        v-if="showError"
        class="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded sm:rounded-lg shadow-2xl z-50 font-bold text-xs sm:text-sm flex items-center gap-1.5"
      >
        <i class="fas fa-exclamation-circle"></i>
        {{ errorMessage }}
      </div>
    </div>
  </section>
</template>

<script>
import { db } from '@/firebase';
import { collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';

export default {
  name: 'Testimonials',
  data() {
    return {
      showForm: false,
      showSuccess: false,
      showError: false,
      errorMessage: '',
      testimonials: [],
      newTestimonial: {
        name: '',
        email: '',
        role: '',
        rating: 5,
        content: ''
      },
      loading: false,
      isSubmitting: false
    }
  },
  computed: {
    displayedTestimonials() {
      return this.testimonials
    }
  },
  async mounted() {
    await this.loadTestimonials()
    this.setupScrollAnimation()
  },
  updated() {
    this.$nextTick(() => {
      this.setupScrollAnimation()
    })
  },
  methods: {
    async loadTestimonials() {
      this.loading = true;
      try {
        const q = query(
          collection(db, 'testimonials'), 
          orderBy('timestamp', 'desc'),
          limit(6)
        );
        
        const querySnapshot = await getDocs(q);
        this.testimonials = [];
        
        querySnapshot.forEach((doc) => {
          this.testimonials.push({
            id: doc.id,
            ...doc.data()
          });
        });
        
        console.log('Loaded testimonials:', this.testimonials.length);
      } catch (error) {
        console.error('Error loading testimonials:', error);
        this.showError = true;
        this.errorMessage = 'Failed to load testimonials';
        setTimeout(() => {
          this.showError = false;
        }, 3000);
        
        const saved = localStorage.getItem('groceryEscortTestimonials')
        if (saved) {
          this.testimonials = JSON.parse(saved)
        }
      } finally {
        this.loading = false;
      }
    },
    
    async submitTestimonial() {
      this.isSubmitting = true;
      try {
        const testimonialData = {
          name: this.newTestimonial.name,
          email: this.newTestimonial.email,
          role: this.newTestimonial.role,
          rating: this.newTestimonial.rating,
          content: this.newTestimonial.content,
          timestamp: Date.now(),
          approved: false
        };

        const docRef = await addDoc(collection(db, 'testimonials'), testimonialData);
        console.log('Testimonial added with ID: ', docRef.id);

        this.testimonials.unshift({
          id: docRef.id,
          ...testimonialData
        });

        if (this.testimonials.length > 6) {
          this.testimonials.pop();
        }

        this.saveToLocalStorage();

        this.newTestimonial = {
          name: '',
          email: '',
          role: '',
          rating: 5,
          content: ''
        };

        this.showForm = false;
        this.showSuccess = true;

        setTimeout(() => {
          this.showSuccess = false;
        }, 3000);

      } catch (error) {
        console.error('Error adding testimonial:', error);
        this.showError = true;
        this.errorMessage = 'Failed to submit testimonial. Please try again.';
        setTimeout(() => {
          this.showError = false;
        }, 3000);
      } finally {
        this.isSubmitting = false;
      }
    },
    
    saveToLocalStorage() {
      localStorage.setItem('groceryEscortTestimonials', JSON.stringify(this.testimonials));
    },
    
    getInitials(name) {
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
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

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@media (max-width: 640px) {
  .container {
    overflow-x: hidden;
  }
}
</style>