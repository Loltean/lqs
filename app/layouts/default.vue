<template>
  <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900">
    <header
      class="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-all duration-300"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <nuxt-link to="/">
            <div
              class="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
            >
              <div
                class="w-10 h-10 bg-gradient-to-br from-teal-500 to-slate-700 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:shadow-lg transition-all duration-300"
              >
                L
              </div>
              <div class="flex flex-col leading-none">
                <span class="font-bold text-2xl tracking-tight text-slate-900"
                  >LQS</span
                >
              </div>
            </div>
          </nuxt-link>

          <nav class="hidden md:flex items-center space-x-8">
            <nuxt-link
              to="/services"
              class="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
            >
              Services
            </nuxt-link>
            <nuxt-link
              to="/case-studies"
              class="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
            >
              Case Studies
            </nuxt-link>
            <nuxt-link
              to="/about"
              class="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
            >
              About Us
            </nuxt-link>

            <nuxt-link
              to="/contact"
              class="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Contact Us
            </nuxt-link>
          </nav>

          <div class="flex items-center md:hidden">
            <button
              @click="toggleMobileMenu"
              class="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              <svg
                v-if="!mobileMenuOpen"
                class="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
              <svg
                v-else
                class="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-4 opacity-0"
      >
        <div
          v-if="mobileMenuOpen"
          class="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl"
        >
          <div class="px-4 py-6 space-y-4 flex flex-col items-center">
            <nuxt-link
              to="/services"
              class="text-lg font-medium text-slate-700 hover:text-teal-600 w-full text-center py-2"
            >
              Services
            </nuxt-link>
            <nuxt-link
              to="/case-studies"
              class="text-lg font-medium text-slate-700 hover:text-teal-600 w-full text-center py-2"
            >
              Case Studies
            </nuxt-link>
            <nuxt-link
              to="/about"
              class="text-lg font-medium text-slate-700 hover:text-teal-600 w-full text-center py-2"
            >
              About Us
            </nuxt-link>
            <nuxt-link
              to="/contact"
              class="text-lg font-medium text-slate-700 hover:text-teal-600 w-full text-center py-2"
            >
              Contact Us
            </nuxt-link>
          </div>
        </div>
      </transition>
    </header>

    <main class="flex-1 pt-8">
           
      <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900">
                <slot />      
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-slate-50 border-t border-slate-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="text-center pb-12 border-b border-slate-200">
          <h2 class="text-3xl font-extrabold text-slate-900 mb-4 leading-snug">
            Ready to take the next step in compliance?
          </h2>
          <p class="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Get in touch to discuss your specific quality, validation, and
            compliance needs.
          </p>

          <nuxt-link
            to="/contact"
            class="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Contact LQS Today
          </nuxt-link>
        </div>

        <div
          class="mt-10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500"
        >
          <nuxt-link
            to="/"
            class="flex-shrink-0 flex items-center gap-2 cursor-pointer group mb-4 md:mb-0"
          >
            <div
              class="w-8 h-8 bg-gradient-to-br from-teal-500 to-slate-700 rounded-lg flex items-center justify-center text-white font-bold text-base shadow-md transition-all duration-300"
            >
              L
            </div>
            <div class="flex flex-col leading-none">
              <span class="font-bold text-xl tracking-tight text-slate-900"
                >LQS</span
              >
            </div>
          </nuxt-link>

          <div
            class="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 items-center"
          >
            <div class="order-2 md:order-1">
              <p>
                &copy; {{ new Date().getFullYear() }} LQS. All rights reserved.
              </p>
            </div>
            <div class="order-1 md:order-2 flex space-x-4 text-slate-600">
              <nuxt-link
                to="/about"
                class="hover:text-slate-900 transition font-medium"
                >About</nuxt-link
              >
              <a href="#" class="hover:text-slate-900 transition"
                >Privacy Policy</a
              >
              <a href="#" class="hover:text-slate-900 transition">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

useHead({
  title: "LQS – Specialised Quality & Compliance Support",
  meta: [
    {
      name: "description",
      content:
        "LQS helps pharma, biotech, SaMD and life-science technology organisations build inspection-ready systems, strengthen QMS, and navigate clinical-to-commercial growth.",
    },
  ],
});

// Navigation State
const mobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

const route = useRoute();

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false;
  }
);
</script>
