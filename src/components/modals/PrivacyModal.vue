<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in" @click.self="closeModal">
    <div class="bg-gradient-to-br from-[#fefae0] to-white rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[95vh] sm:max-h-[90vh] shadow-2xl border border-[#4a7c2e]/20 animate-slide-up overflow-hidden">
      <!-- Header -->
      <div class="sticky top-0 bg-[#fefae0]/95 backdrop-blur-md border-b border-[#4a7c2e]/10 px-4 sm:px-6 md:px-8 py-4 sm:py-6 z-10">
        <div class="flex justify-between items-start gap-3">
          <div class="flex-1 min-w-0">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-[#2d5016] mb-1 sm:mb-2">Privacy Policy</h2>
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
          <!-- Privacy First Commitment -->
          <section class="bg-gradient-to-r from-[#4a7c2e] to-[#c65d2f] rounded-xl p-4 sm:p-6 text-white shadow-2xl">
            <h3 class="text-xl sm:text-2xl font-black mb-2 sm:mb-3">Our Privacy First Commitment</h3>
            <p class="text-sm sm:text-base text-white/95 leading-relaxed font-semibold">At GroceryEscort, we believe your shopping data is yours and yours alone. We've built our app on a "Privacy First" principle, ensuring that your personal information stays exactly where it belongs - on your device.</p>
          </section>

          <!-- Introduction -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">1</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Introduction</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Welcome to GroceryEscort's Privacy Policy. This policy explains how we handle your personal information when you use our mobile application and website.</p>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-black">Key Principle: We don't collect, store, or transmit your personal shopping data unless you explicitly give us permission to do so.</p>
              </div>
            </div>
          </section>

          <!-- Information Collection -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">2</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Information We Collect</h3>
                <div class="space-y-3 sm:space-y-4">
                  <div>
                    <p class="font-black text-[#2d5016] mb-2 text-sm sm:text-base">Personal Information (Optional):</p>
                    <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Account information (if you choose to create an account in future updates)</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Email address (for support inquiries only)</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Contact information (when you reach out to us)</span></li>
                    </ul>
                  </div>
                  <div>
                    <p class="font-black text-[#2d5016] mb-2 text-sm sm:text-base">Usage Information (With Your Consent):</p>
                    <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>App usage statistics (anonymized)</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Device information (for technical support)</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Crash reports (to improve app stability)</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Data We DON'T Collect -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">3</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">What We DON'T Collect</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Unlike most apps, we DON'T collect:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your shopping lists (stored locally only)</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your purchase history (never leaves your device)</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your budget information (completely private)</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your shopping patterns or behaviors</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your location data</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your personal identifiers (unless you provide them)</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Local Data Storage -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">4</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Local Data Storage</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">All your shopping data stays locally on your device:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Shopping lists are stored only on your device</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Budget tracking data remains private and local</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Purchase history never transmitted to our servers</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Offline functionality ensures data privacy</span></li>
                </ul>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed bg-[#c65d2f]/10 p-3 rounded-lg font-semibold">
                  <strong>Important:</strong> We recommend regular backups of your device, as we are not responsible for data loss due to device issues, loss, or damage.
                </p>
              </div>
            </div>
          </section>

          <!-- How We Use Information -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">5</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">How We Use Information</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">The limited information we may collect (with your consent) is used only for:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Providing and maintaining our services</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Responding to your support inquiries</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Improving app performance and fixing bugs</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Communicating updates or changes to our services</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Complying with legal obligations</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Data Sharing -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">6</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Data Sharing and Disclosure</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We do NOT sell, trade, or rent your personal information to third parties. We may only share information in these limited circumstances:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>With your explicit consent</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>To comply with legal requirements or court orders</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>To protect our rights, safety, or property</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>With service providers who assist in app operations (under strict confidentiality agreements)</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Third-Party Services -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">7</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Third-Party Services</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Our website may contain links to third-party websites (such as social media platforms). Please note:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>We are not responsible for the privacy practices of these sites</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>We do not control the content or policies of third-party sites</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>We encourage you to review their privacy policies</span></li>
                </ul>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">We do NOT use third-party analytics, advertising networks, or tracking services without your explicit consent.</p>
              </div>
            </div>
          </section>

          <!-- User Rights -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">8</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Your Rights</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">You have the following rights regarding your information:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span><strong>Access:</strong> Request access to any personal information we hold</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span><strong>Correction:</strong> Request correction of inaccurate information</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span><strong>Deletion:</strong> Request deletion of your personal information</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span><strong>Opt-Out:</strong> Withdraw consent for data collection at any time</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span><strong>Data Portability:</strong> Request a copy of your data in a portable format</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Device Permissions -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">9</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Device Permissions</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Our app may request the following permissions:</p>
                <div class="space-y-3">
                  <div>
                    <p class="font-black text-[#2d5016] mb-2 text-sm sm:text-base">Android Permissions:</p>
                    <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Storage Access - To save your shopping lists locally</span></li>
                      <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Notifications (Optional) - For shopping reminders and budget alerts</span></li>
                    </ul>
                  </div>
                  <div>
                    <p class="font-black text-[#2d5016] mb-2 text-sm sm:text-base">iOS Permissions (Coming Soon):</p>
                    <p class="text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">Similar permissions will be requested with clear explanations</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- User Content -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">10</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Testimonials and User Content</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">If you submit testimonials or feedback:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>You grant us permission to display your submission</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>You can choose to remain anonymous or use a first name only</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>You can request removal of your testimonial at any time</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>We will never share additional personal information without consent</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Data Security -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">11</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Data Security</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We implement appropriate security measures to protect your information:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Data encryption on your device</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Secure communication protocols (when online features are used)</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Regular security updates and patches</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Limited access to any collected data</span></li>
                </ul>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">However, no method of transmission or storage is 100% secure. We cannot guarantee absolute security.</p>
              </div>
            </div>
          </section>

          <!-- Children's Privacy -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">12</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Children's Privacy</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">GroceryEscort is intended for users aged 13 and above. We do not knowingly collect personal information from children under 13.</p>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">If you believe we have collected information from a child under 13, please contact us immediately, and we will delete such information promptly.</p>
              </div>
            </div>
          </section>

          <!-- Data Retention -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">13</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Data Retention</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">Since most of your data is stored locally:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Your shopping data remains on your device until you delete it</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Uninstalling the app will delete all local data</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Any information you provide to us (support inquiries) is retained only as long as necessary</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>You can request deletion of any information we hold at any time</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- International Users -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">14</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">International Users</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">GroceryEscort is available globally. By using our services, you acknowledge that your information (if any is collected) may be processed in accordance with this Privacy Policy, regardless of your location.</p>
              </div>
            </div>
          </section>

          <!-- Changes to Privacy Policy -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">15</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Changes to This Privacy Policy</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">We may update this Privacy Policy from time to time. We will notify you of changes by:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 mb-3 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Posting the new Privacy Policy on this page</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Updating the "Last Updated" date</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Providing in-app notifications for significant changes</span></li>
                </ul>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">We encourage you to review this Privacy Policy periodically for any changes.</p>
              </div>
            </div>
          </section>

          <!-- Contact Us -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">16</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Contact Us</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed mb-2 sm:mb-3 font-semibold">If you have any questions about this Privacy Policy or our privacy practices, please contact us at:</p>
                <ul class="space-y-1.5 sm:space-y-2 text-[#2d5016] ml-3 sm:ml-4 font-semibold text-sm sm:text-base">
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Email: groceryescort@gmail.com</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Social Media: @groceryescort</span></li>
                  <li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#c65d2f] rounded-full mt-1.5 flex-shrink-0"></span><span>Website Contact Form</span></li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Consent -->
          <section class="bg-gradient-to-br from-[#fefae0] to-white rounded-xl p-4 sm:p-6 border border-[#4a7c2e]/5 hover:border-[#c65d2f]/20 transition-all duration-300 shadow-lg hover:shadow-xl">
            <div class="flex items-start gap-3 sm:gap-4">
              <div class="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#c65d2f] to-[#4a7c2e] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-black shadow-lg">17</div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg sm:text-xl font-black text-[#2d5016] mb-2 sm:mb-3">Your Consent</h3>
                <p class="text-sm sm:text-base text-[#2d5016] leading-relaxed font-semibold">By using GroceryEscort, you consent to this Privacy Policy. If you do not agree with this policy, please do not use our services.</p>
              </div>
            </div>
          </section>

          <!-- Footer Message -->
          <div class="bg-gradient-to-r from-[#4a7c2e] to-[#c65d2f] rounded-xl p-4 sm:p-6 text-center mt-4 sm:mt-6 md:mt-8 mb-4 sm:mb-6 shadow-2xl">
            <p class="text-white font-black text-base sm:text-lg mb-2">Your Privacy Matters</p>
            <p class="text-white/90 text-xs sm:text-sm font-semibold">We're committed to keeping your shopping data private and secure. Questions? Contact us anytime at groceryescort@gmail.com</p>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="sticky bottom-0 bg-[#fefae0]/95 backdrop-blur-md border-t border-[#4a7c2e]/10 px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p class="text-xs sm:text-sm text-[#2d5016]/60 font-semibold text-center sm:text-left">Scroll to read our complete privacy policy</p>
        <button @click="closeModal" class="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#4a7c2e] text-white rounded-xl sm:rounded-2xl hover:bg-[#c65d2f] transition-all duration-300 font-black shadow-md hover:shadow-lg text-sm sm:text-base">
          I Understand
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PrivacyModal',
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