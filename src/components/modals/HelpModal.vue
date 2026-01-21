<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in" @click.self="closeModal">
    <div class="bg-gradient-to-br from-[#fefae0] to-white rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[95vh] sm:max-h-[90vh] shadow-2xl border border-[#4a7c2e]/20 animate-slide-up overflow-hidden">
      <!-- Header -->
      <div class="sticky top-0 bg-[#fefae0]/95 backdrop-blur-md border-b border-[#4a7c2e]/10 px-4 sm:px-6 md:px-8 py-4 sm:py-6 z-10">
        <div class="flex justify-between items-start gap-3">
          <div class="flex-1 min-w-0">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-[#2d5016] mb-1 sm:mb-2">Help Center</h2>
            <p class="text-xs sm:text-sm text-[#2d5016]/60 font-semibold">Find answers to common questions about GroceryEscort</p>
          </div>
          <button @click="closeModal" class="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#c65d2f]/10 text-[#c65d2f] rounded-full hover:bg-[#c65d2f] hover:text-white hover:rotate-90 transition-all duration-300 flex items-center justify-center text-xl sm:text-2xl font-bold">
            &times;
          </button>
        </div>

        <!-- Search Bar -->
        <div class="mt-3 sm:mt-4">
          <div class="relative">
            <input 
              v-model="searchQuery" 
              type="text" 
              placeholder="Search for help..." 
              class="w-full px-3 sm:px-4 py-2.5 sm:py-3 pl-10 sm:pl-12 rounded-xl border-2 border-[#4a7c2e]/20 focus:border-[#c65d2f] focus:outline-none focus:ring-2 focus:ring-[#c65d2f]/20 transition-all font-semibold text-sm sm:text-base"
            />
            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-[#2d5016]/40 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
        </div>

        <!-- Category Tabs -->
        <div class="flex gap-2 mt-3 sm:mt-4 overflow-x-auto pb-2 hide-scrollbar">
          <button 
            v-for="category in categories" 
            :key="category.id"
            @click="activeCategory = category.id"
            :class="[
              'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-black whitespace-nowrap transition-all duration-300 text-xs sm:text-sm',
              activeCategory === category.id 
                ? 'bg-[#4a7c2e] text-white shadow-lg' 
                : 'bg-white/50 text-[#2d5016] hover:bg-[#c65d2f]/20'
            ]"
          >
            {{ category.name }}
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="overflow-y-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6" style="max-height: calc(95vh - 320px);">
        <div class="space-y-4 sm:space-y-6">
          <!-- FAQ Items -->
          <div v-for="(item, index) in filteredFAQs" :key="index" class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl">
            <button 
              @click="toggleFAQ(index)"
              class="w-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between text-left hover:bg-[#c65d2f]/5 transition-all duration-300"
            >
              <div class="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
                <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white font-black shadow-lg text-sm sm:text-base">
                  {{ index + 1 }}
                </div>
                <div class="flex-1 min-w-0">
                  <h3 class="text-base sm:text-lg font-black text-[#2d5016] mb-1 pr-2">{{ item.question }}</h3>
                  <p class="text-xs text-[#c65d2f] font-bold">{{ item.category }}</p>
                </div>
              </div>
              <svg 
                :class="['w-5 h-5 sm:w-6 sm:h-6 text-[#c65d2f] transition-transform duration-300 flex-shrink-0', openFAQ === index ? 'rotate-180' : '']" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            
            <div 
              v-show="openFAQ === index"
              class="px-4 sm:px-6 pb-3 sm:pb-4 animate-slide-down"
            >
              <div class="ml-0 sm:ml-14 text-sm sm:text-base text-[#2d5016] leading-relaxed space-y-2 sm:space-y-3 font-semibold" v-html="item.answer"></div>
            </div>
          </div>

          <!-- No Results -->
          <div v-if="filteredFAQs.length === 0" class="text-center py-8 sm:py-12">
            <svg class="w-12 h-12 sm:w-16 sm:h-16 text-[#2d5016]/30 mx-auto mb-3 sm:mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p class="text-[#2d5016]/60 text-base sm:text-lg font-semibold">No results found. Try a different search term.</p>
          </div>
        </div>

        <!-- Contact Support Section -->
        <div class="bg-gradient-to-r from-[#4a7c2e] to-[#c65d2f] rounded-xl p-4 sm:p-6 text-center mt-6 sm:mt-8 mb-4 sm:mb-6 shadow-2xl">
          <h3 class="text-xl sm:text-2xl font-black text-white mb-2">Still Need Help?</h3>
          <p class="text-sm sm:text-base text-white/95 mb-3 sm:mb-4 font-semibold">Can't find what you're looking for? We're here to help!</p>
          <div class="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
            <a href="mailto:groceryescort@gmail.com" class="px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-[#4a7c2e] rounded-xl sm:rounded-2xl hover:bg-[#fefae0] transition-all duration-300 font-black inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm sm:text-base">
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              Email Support
            </a>
           <a href="https://www.facebook.com/profile.php?id=61581793184642&mibextid=rS40aB7S9Ucbxw6v" target="_blank" rel="noopener noreferrer" class="px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-[#c65d2f] rounded-xl sm:rounded-2xl hover:bg-[#fefae0] transition-all duration-300 font-black inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm sm:text-base">
  <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
  GroceryEscort
</a>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="sticky bottom-0 bg-[#fefae0]/95 backdrop-blur-md border-t border-[#4a7c2e]/10 px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p class="text-xs sm:text-sm text-[#2d5016]/60 font-semibold text-center sm:text-left">{{ filteredFAQs.length }} article{{ filteredFAQs.length !== 1 ? 's' : '' }} found</p>
        <button @click="closeModal" class="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#4a7c2e] text-white rounded-xl sm:rounded-2xl hover:bg-[#c65d2f] transition-all duration-300 font-black shadow-md hover:shadow-lg text-sm sm:text-base">
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HelpCenterModal',
  data() {
    return {
      searchQuery: '',
      activeCategory: 'all',
      openFAQ: null,
      categories: [
        { id: 'all', name: 'All Topics' },
        { id: 'getting-started', name: 'Getting Started' },
        { id: 'features', name: 'Features' },
        { id: 'account', name: 'Account & Privacy' },
        { id: 'troubleshooting', name: 'Troubleshooting' }
      ],
      faqs: [
        {
          category: 'Getting Started',
          categoryId: 'getting-started',
          question: 'How do I download and install GroceryEscort?',
          answer: `
            <p><strong>For Android Users:</strong></p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Visit our official website at groceryescort.com</li>
              <li>Click on the "Download for Android" button</li>
              <li>Open the downloaded APK file and follow installation prompts</li>
              <li>Grant necessary permissions when requested</li>
            </ul>
            <p class="mt-3"><strong>For iOS Users:</strong></p>
            <p>Our iOS app is currently in development and will be available soon on the Apple App Store!</p>
          `
        },
        {
          category: 'Getting Started',
          categoryId: 'getting-started',
          question: 'Do I need an account to use GroceryEscort?',
          answer: `
            <p>No! GroceryEscort works completely offline and doesn't require account creation for basic functionality. All your data is stored locally on your device.</p>
            <p class="mt-2">However, we may introduce optional account features in the future for cloud backup and sync capabilities.</p>
          `
        },
        {
          category: 'Getting Started',
          categoryId: 'getting-started',
          question: 'What are the minimum requirements to run GroceryEscort?',
          answer: `
            <p><strong>Android Requirements:</strong></p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Android 5.0 (Lollipop) or higher</li>
              <li>At least 50MB of free storage space</li>
              <li>No internet connection required for basic features</li>
            </ul>
          `
        },
        {
          category: 'Features',
          categoryId: 'features',
          question: 'How do I create a shopping list?',
          answer: `
            <p>Creating a shopping list is easy:</p>
            <ol class="list-decimal ml-4 space-y-1">
              <li>Open the GroceryEscort app</li>
              <li>Tap the "+" or "New List" button</li>
              <li>Add items by typing or using voice input</li>
              <li>Set quantities and prices for budget tracking</li>
              <li>Organize items by category if desired</li>
            </ol>
            <p class="mt-2">Your list is automatically saved locally on your device!</p>
          `
        },
        {
          category: 'Features',
          categoryId: 'features',
          question: 'How does real-time budget tracking work?',
          answer: `
            <p>Our budget tracker helps you stay within your spending limits:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Set a budget for each shopping trip</li>
              <li>Add prices as you shop</li>
              <li>See your remaining budget in real-time</li>
              <li>Get alerts when approaching your limit</li>
              <li>View spending breakdown by category</li>
            </ul>
          `
        },
        {
          category: 'Features',
          categoryId: 'features',
          question: 'Can I view my purchase history?',
          answer: `
            <p>Yes! GroceryEscort keeps a complete history of your shopping trips with timestamps:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Access past shopping lists</li>
              <li>View what you bought and when</li>
              <li>See how much you spent</li>
              <li>Reuse previous lists for repeat shopping</li>
              <li>Track spending patterns over time</li>
            </ul>
            <p class="mt-2">All history is stored locally and private to you.</p>
          `
        },
        {
          category: 'Features',
          categoryId: 'features',
          question: 'What analytics and reports are available?',
          answer: `
            <p>GroceryEscort provides insightful analytics:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Monthly spending trends</li>
              <li>Category-wise expense breakdown</li>
              <li>Most purchased items</li>
              <li>Budget vs actual spending comparison</li>
              <li>Shopping frequency patterns</li>
            </ul>
            <p class="mt-2">All analytics are generated from your local data only.</p>
          `
        },
        {
          category: 'Features',
          categoryId: 'features',
          question: 'Does GroceryEscort work offline?',
          answer: `
            <p><strong>Yes, absolutely!</strong> GroceryEscort is designed to work 100% offline. You can:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Create and edit shopping lists anywhere</li>
              <li>Track your budget in real-time</li>
              <li>View purchase history</li>
              <li>Access all analytics features</li>
            </ul>
            <p class="mt-2">No internet connection is required for any core functionality!</p>
          `
        },
        {
          category: 'Account & Privacy',
          categoryId: 'account',
          question: 'Is my data safe and private?',
          answer: `
            <p><strong>Absolutely!</strong> We operate on a "Privacy First" principle:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>All data is stored locally on your device only</li>
              <li>We don't collect personal information without consent</li>
              <li>No data is transmitted to our servers</li>
              <li>Your shopping habits stay completely private</li>
              <li>No tracking or analytics without permission</li>
            </ul>
            <p class="mt-2">Read our full <a href="#" class="text-warm-orange hover:underline font-semibold">Privacy Policy</a> for more details.</p>
          `
        },
        {
          category: 'Account & Privacy',
          categoryId: 'account',
          question: 'What permissions does the app need?',
          answer: `
            <p>GroceryEscort requires minimal permissions:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li><strong>Storage Access:</strong> To save your shopping lists locally</li>
              <li><strong>Notifications (Optional):</strong> For reminders and budget alerts</li>
            </ul>
            <p class="mt-2">We'll always explain why we need a permission before requesting it.</p>
          `
        },
        {
          category: 'Account & Privacy',
          categoryId: 'account',
          question: 'How do I backup my data?',
          answer: `
            <p>Since all data is stored locally, we recommend:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Use your device's built-in backup features</li>
              <li>Regular device backups to cloud storage</li>
              <li>Keep your device secure</li>
            </ul>
            <p class="mt-2"><strong>Note:</strong> We're not responsible for data loss due to device issues. A cloud backup feature may be added in future updates.</p>
          `
        },
        {
          category: 'Account & Privacy',
          categoryId: 'account',
          question: 'Can I export my data?',
          answer: `
            <p>Currently, data export features are in development. Future updates may include:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Export shopping lists as PDF or CSV</li>
              <li>Share lists with family members</li>
              <li>Backup data to cloud storage</li>
            </ul>
            <p class="mt-2">Stay tuned for updates!</p>
          `
        },
        {
          category: 'Troubleshooting',
          categoryId: 'troubleshooting',
          question: 'The app won\'t install on my device. What should I do?',
          answer: `
            <p>Try these troubleshooting steps:</p>
            <ol class="list-decimal ml-4 space-y-1">
              <li>Check if your device meets minimum requirements (Android 5.0+)</li>
              <li>Enable "Install from Unknown Sources" in settings</li>
              <li>Ensure you have enough storage space (50MB minimum)</li>
              <li>Download the latest version from our official website</li>
              <li>Try restarting your device</li>
            </ol>
            <p class="mt-2">Still having issues? Contact us at <a href="mailto:groceryescort@gmail.com" class="text-warm-orange hover:underline font-semibold">groceryescort@gmail.com</a></p>
          `
        },
        {
          category: 'Troubleshooting',
          categoryId: 'troubleshooting',
          question: 'I lost my shopping list data. Can I recover it?',
          answer: `
            <p>If you've lost your data:</p>
            <ul class="list-disc ml-4 space-y-1">
              <li>Check if your device has an automatic backup</li>
              <li>Look for device-level backup in Settings</li>
              <li>Try restoring from cloud backup if enabled</li>
            </ul>
            <p class="mt-2"><strong>Unfortunately</strong>, since data is stored locally, we cannot recover lost data from our end. This is why regular device backups are important!</p>
          `
        },
        {
          category: 'Troubleshooting',
          categoryId: 'troubleshooting',
          question: 'The app is running slowly or crashing. What can I do?',
          answer: `
            <p>Try these solutions:</p>
            <ol class="list-decimal ml-4 space-y-1">
              <li>Close and restart the app</li>
              <li>Clear app cache in device settings</li>
              <li>Ensure you have the latest version installed</li>
              <li>Free up device storage space</li>
              <li>Restart your device</li>
              <li>Reinstall the app (your local data should persist)</li>
            </ol>
            <p class="mt-2">If problems continue, please contact support with details about your device model and Android version.</p>
          `
        },
        {
          category: 'Troubleshooting',
          categoryId: 'troubleshooting',
          question: 'How do I update the app to the latest version?',
          answer: `
            <p>To update GroceryEscort:</p>
            <ol class="list-decimal ml-4 space-y-1">
              <li>Visit our official website at groceryescort.com</li>
              <li>Download the latest version</li>
              <li>Install over the existing app</li>
              <li>Your data will be preserved</li>
            </ol>
            <p class="mt-2">We'll add in-app update notifications in future versions!</p>
          `
        }
      ]
    }
  },
  computed: {
    filteredFAQs() {
      let filtered = this.faqs

      // Filter by category
      if (this.activeCategory !== 'all') {
        filtered = filtered.filter(faq => faq.categoryId === this.activeCategory)
      }

      // Filter by search query
      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(faq => 
          faq.question.toLowerCase().includes(query) || 
          faq.answer.toLowerCase().includes(query) ||
          faq.category.toLowerCase().includes(query)
        )
      }

      return filtered
    }
  },
  mounted() {
    document.addEventListener('keydown', this.handleEscape)
    document.body.style.overflow = 'hidden'
  },
  beforeUnmount() {
    document.removeEventListener('keydown', this.handleEscape)
    document.body.style.overflow = ''
  },
  methods: {
    closeModal() {
      this.$emit('close')
    },
    handleEscape(e) {
      if (e.key === 'Escape') {
        this.closeModal()
      }
    },
    toggleFAQ(index) {
      this.openFAQ = this.openFAQ === index ? null : index
    }
  }
}
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slide-up {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slide-down {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 1000px;
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.4s ease-out;
}

.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}

/* Hide scrollbar for category tabs while maintaining scroll functionality */
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Custom scrollbar */
.overflow-y-auto::-webkit-scrollbar,
.overflow-x-auto::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

@media (min-width: 640px) {
  .overflow-y-auto::-webkit-scrollbar,
  .overflow-x-auto::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
}

.overflow-y-auto::-webkit-scrollbar-track,
.overflow-x-auto::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb,
.overflow-x-auto::-webkit-scrollbar-thumb {
  background: rgba(198, 93, 47, 0.3);
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover,
.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: rgba(198, 93, 47, 0.5);
}
</style>