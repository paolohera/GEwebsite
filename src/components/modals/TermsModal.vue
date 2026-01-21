<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in" @click.self="closeModal">
    <div class="bg-gradient-to-br from-[#fefae0] to-white rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[95vh] sm:max-h-[90vh] shadow-2xl border border-[#4a7c2e]/20 animate-slide-up overflow-hidden">
      <!-- Header -->
      <div class="sticky top-0 bg-[#fefae0]/95 backdrop-blur-md border-b border-[#4a7c2e]/10 px-4 sm:px-6 md:px-8 py-4 sm:py-6 z-10">
        <div class="flex justify-between items-start gap-3">
          <div class="flex-1 min-w-0">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-[#2d5016] mb-1 sm:mb-2">Terms & Conditions</h2>
            <p class="text-xs sm:text-sm text-[#2d5016]/60 font-semibold">Last Updated: October 12, 2025</p>
          </div>
          <button @click="closeModal" class="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#c65d2f]/10 text-[#c65d2f] rounded-full hover:bg-[#c65d2f] hover:text-white hover:rotate-90 transition-all duration-300 flex items-center justify-center text-xl sm:text-2xl font-bold">
            &times;
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="overflow-y-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6" style="max-height: calc(95vh - 240px);">
        <div class="space-y-4 sm:space-y-6 md:space-y-8">
          <!-- Acceptance of Terms -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">1</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Acceptance of Terms</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">By accessing and using the GroceryEscort website (the "Website") and mobile application (the "App"), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our Website or App.</p>
              </div>
            </div>
          </section>

          <!-- Description of Service -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">2</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Description of Service</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">GroceryEscort provides a mobile application that serves as a personal shopping assistant with the following features:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Smart list building functionality</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Real-time budget tracking</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Purchase history with timestamps</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Budget analytics and reporting</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Offline functionality</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- User Eligibility -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">3</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">User Eligibility</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">You must be at least 13 years of age to use our services. By using GroceryEscort, you represent that you meet this age requirement.</p>
              </div>
            </div>
          </section>

          <!-- Account Registration -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">4</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Account Registration</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">While GroceryEscort works offline and doesn't require account creation for basic functionality, certain features may require registration in future updates.</p>
              </div>
            </div>
          </section>

          <!-- Privacy Policy -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">5</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Privacy Policy</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Your privacy is important to us. GroceryEscort operates on a "Privacy First" principle:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-2 sm:mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>All your shopping data stays locally on your device</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>We do not collect personal information without your consent</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>No data is transmitted to our servers without explicit permission</span></li>
                </ul>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">Please review our separate Privacy Policy for detailed information.</p>
              </div>
            </div>
          </section>

          <!-- License and Use -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">6</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">License and Use</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We grant you a limited, non-exclusive, non-transferable license to:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Download and install the GroceryEscort app on your personal devices</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Use the app for personal, non-commercial purposes</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Access our Website for informational purposes</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Restrictions -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">7</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Restrictions</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">You agree not to:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Reverse engineer, decompile, or disassemble the app</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Use the service for any illegal purposes</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Attempt to gain unauthorized access to our systems</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Distribute malware or harmful code through our services</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Use our services to violate any laws or regulations</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Intellectual Property -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">8</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Intellectual Property</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">All content on the GroceryEscort Website and App, including but not limited to:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-2 sm:mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Text, graphics, logos, and images</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Software code and application design</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>"GroceryEscort" name and branding</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Unique features and functionality</span></li>
                </ul>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">are the property of GroceryEscort and are protected by copyright and trademark laws.</p>
              </div>
            </div>
          </section>

          <!-- User Content -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">9</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">User Content</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">When you submit testimonials or other content:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>You grant us permission to display your submission</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>You represent that you have the right to share the content</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Content must not violate any third-party rights</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Third-Party Links -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">10</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Third-Party Links</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Our Website may contain links to third-party websites (social media platforms). We are not responsible for:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>The content or practices of these third-party sites</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Any damages or losses resulting from using these links</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Disclaimer of Warranties -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">11</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Disclaimer of Warranties</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">GroceryEscort is provided "as is" and "as available" without warranties of any kind. We do not guarantee that:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>The service will be uninterrupted or error-free</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>The results obtained from using the service will be accurate or reliable</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>The service will meet your specific requirements</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Limitation of Liability -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">12</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Limitation of Liability</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">To the fullest extent permitted by law, GroceryEscort shall not be liable for:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Any indirect, incidental, or consequential damages</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Loss of profits, data, or other intangible losses</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Damages resulting from the use or inability to use our services</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Service Modifications -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">13</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Service Modifications</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We reserve the right to:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Modify or discontinue any part of our services</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Update these Terms and Conditions at any time</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Change pricing structure (though currently free)</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Offline Functionality -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">14</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Offline Functionality</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">GroceryEscort is designed to work offline, but:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>We are not responsible for data loss due to device issues</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Regular backups of your data are recommended</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Some features may require internet connectivity for updates</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Mobile Application -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">15</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Mobile Application</h3>
                <div class="space-y-3">
                  <div>
                    <p class="font-black text-[#2d5016] mb-2 text-sm sm:text-base">Android App:</p>
                    <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Available for download directly from our website</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>May require certain permissions for optimal functionality</span></li>
                    </ul>
                  </div>
                  <div>
                    <p class="font-black text-[#2d5016] mb-2 text-sm sm:text-base">iOS App:</p>
                    <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Currently in development ("Coming Soon")</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Will be subject to Apple App Store terms when available</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Termination -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">16</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Termination</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We may terminate or suspend access to our services immediately, without prior notice, for conduct that we believe:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Violates these Terms and Conditions</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>May cause harm to other users or our service</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Is illegal or violates third-party rights</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Governing Law -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">17</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Governing Law</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">These Terms shall be governed by the laws of Philippines, without regard to its conflict of law provisions.</p>
              </div>
            </div>
          </section>

          <!-- Changes to Terms -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">18</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Changes to Terms</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We may update these Terms and Conditions from time to time. We will notify users of any changes by:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Posting the new Terms on this page</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Updating the "Last Updated" date</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Where appropriate, providing in-app notifications</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Contact Information -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">19</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Contact Information</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">For questions about these Terms and Conditions, please contact us at:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Email: groceryescort@gmail.com</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Social Media: @groceryescort</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Severability -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">20</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Severability</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions will remain in full force and effect.</p>
              </div>
            </div>
          </section>

          <!-- Footer Message -->
          <div class="bg-gradient-to-r from-[#4a7c2e] to-[#c65d2f] rounded-xl p-4 sm:p-6 text-center mt-4 sm:mt-6 md:mt-8 mb-4 sm:mb-6 shadow-2xl">
            <p class="text-white font-black text-base sm:text-lg mb-2">By using GroceryEscort, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.</p>
            <p class="text-white/90 text-xs sm:text-sm font-semibold">GroceryEscort - Your personal shopping assistant for stress-free grocery shopping.</p>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="sticky bottom-0 bg-[#fefae0]/95 backdrop-blur-md border-t border-[#4a7c2e]/10 px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p class="text-xs sm:text-sm text-[#2d5016]/60 font-semibold text-center sm:text-left">Scroll to read all terms and conditions</p>
        <button @click="closeModal" class="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#4a7c2e] text-white rounded-xl sm:rounded-2xl hover:bg-[#c65d2f] transition-all duration-300 font-black shadow-md hover:shadow-lg text-sm sm:text-base">
          I Understand
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TermsModal',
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

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.4s ease-out;
}

/* Custom scrollbar */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

@media (min-width: 640px) {
  .overflow-y-auto::-webkit-scrollbar {
    width: 8px;
  }
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: rgba(198, 93, 47, 0.3);
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: rgba(198, 93, 47, 0.5);
}
</style>