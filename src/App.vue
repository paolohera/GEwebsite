<template>
  <div id="app" class="bg-cream-white text-dark-olive">
    <Header />
    <main>
      <Hero />
      <About />
      <Features />
   
      <Guide />
     
      <Contact />
      <FAQ />
      <Testimonials />
    </main>
    <Footer />
    
    <!-- Modals -->
    <ApologyModal v-if="showApologyModal" @close="showApologyModal = false" />
    <TermsModal v-if="showTermsModal" @close="showTermsModal = false" />
    <PrivacyModal v-if="showPrivacyModal" @close="showPrivacyModal = false" />
    <HelpModal v-if="showHelpModal" @close="showHelpModal = false" />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Features from './components/Features.vue'
import Guide from './components/Guide.vue'
import Testimonials from './components/Testimonials.vue'
import Contact from './components/Contact.vue'
import FAQ from './components/FAQ.vue'
import Footer from './components/Footer.vue'
import ApologyModal from './components/modals/ApologyModal.vue'
import TermsModal from './components/modals/TermsModal.vue'
import PrivacyModal from './components/modals/PrivacyModal.vue'
import HelpModal from './components/modals/HelpModal.vue'


export default {
  name: 'App',
  components: {
    Header,
    About,
    Hero,
    Features,

    Guide,
    Testimonials,
    Contact,
    FAQ,
    Footer,
    ApologyModal,
    TermsModal,
    PrivacyModal,
    HelpModal
  },
  data() {
    return {
      showApologyModal: true, // Set to true so it shows on load
      showTermsModal: false,
      showPrivacyModal: false,
      showHelpModal: false
    }
  },
  provide() {
    return {
      openTermsModal: () => this.showTermsModal = true,
      openPrivacyModal: () => this.showPrivacyModal = true,
      openHelpModal: () => this.showHelpModal = true
    }
  }
}
</script>