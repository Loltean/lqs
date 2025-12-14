<script setup lang="ts">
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
</script>

<template>
  <div
    class="font-sans text-slate-800 antialiased bg-white selection:bg-teal-100 selection:text-teal-900"
  >
    <section
      id="hero"
      class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden"
    >
      <div
        class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-50 via-slate-50 to-white"
      ></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1
          class="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight max-w-4xl mx-auto"
        >
          From Clinical to Commercial, <br />
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-slate-700"
            >We Ensure Compliance.</span
          >
        </h1>

        <p
          class="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          LQS helps pharma, biotech, SaMD and life-science technology
          organisations build inspection-ready systems and navigate growth with
          confidence.
        </p>

        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <nuxt-link to="/services">
            <button
              class="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white text-lg font-semibold rounded-lg shadow-lg hover:shadow-teal-500/30 transition-all"
            >
              View Our Services
            </button>
          </nuxt-link>

          <nuxt-link to="/about">
            <button
              class="px-8 py-4 bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-lg font-semibold rounded-lg transition-all"
            >
              Learn More
            </button>
          </nuxt-link>
        </div>
      </div>
    </section>

    <section id="services" class="pt-0 pb-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl font-bold text-slate-900 mb-6">
              Building the foundation for life-saving innovation.
            </h2>
            <p class="text-lg text-slate-600 mb-8">
              We provide specialised support for
              <strong class="text-slate-900"
                >pharma, biotech, SaMD and life-science technology
                organisations</strong
              >. Our mission is to remove regulatory friction so you can focus
              on the science.
            </p>

            <div class="space-y-4">
              <div
                v-for="(item, index) in [
                  'Build inspection-ready systems and processes',
                  'Strengthen Quality Management Systems (QMS)',
                  'Navigate clinical-to-commercial growth',
                  'Access experienced talent & GxP consultants',
                ]"
                :key="index"
                class="flex items-start"
              >
                <div
                  class="flex-shrink-0 h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center mt-1"
                >
                  <svg
                    class="h-4 w-4 text-teal-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p class="ml-4 text-lg text-slate-700">{{ item }}</p>
              </div>
            </div>
          </div>

          <div class="relative">
            <div
              class="absolute -inset-4 bg-gradient-to-r from-teal-100 to-slate-100 rounded-2xl opacity-50 blur-lg"
            ></div>
            <div class="relative grid grid-cols-2 gap-4">
              <div
                class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition"
              >
                <div
                  class="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                >
                  <svg
                    class="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>
                <h3 class="font-bold text-slate-900">Inspection Ready</h3>
                <p class="text-sm text-slate-500 mt-2">
                  Audit-proof systems designed for scrutiny.
                </p>
              </div>

              <div
                class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition"
              >
                <div
                  class="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                >
                  <svg
                    class="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    ></path>
                  </svg>
                </div>
                <h3 class="font-bold text-slate-900">Scientific Rigor</h3>
                <p class="text-sm text-slate-500 mt-2">
                  Data integrity and accuracy first.
                </p>
              </div>

              <div
                class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition"
              >
                <div
                  class="h-10 w-10 bg-teal-100 rounded-lg flex items-center justify-center mb-4"
                >
                  <svg
                    class="w-6 h-6 text-teal-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                </div>
                <h3 class="font-bold text-slate-900">Scalability</h3>
                <p class="text-sm text-slate-500 mt-2">
                  From startup to commercial scale.
                </p>
              </div>

              <div
                class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition"
              >
                <div
                  class="h-10 w-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4"
                >
                  <svg
                    class="w-6 h-6 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0N15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"
                    ></path>
                  </svg>
                </div>
                <h3 class="font-bold text-slate-900">Talent Access</h3>
                <p class="text-sm text-slate-500 mt-2">
                  Subject matter experts on demand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="values" class="py-24 bg-slate-50 scroll-mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-extrabold text-teal-600 mb-4">
            Our Core Philosophy
          </h2>
          <p class="mt-4 text-xl text-slate-600">
            We embed quality and integrity into your culture, ensuring
            compliance supports, not hinders, innovation.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            class="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:border-teal-400 hover:-translate-y-1 group"
          >
            <div class="flex items-center gap-4 mb-4">
              <div
                class="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-6 h-6 text-teal-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8c1.657 0 3 .895 3 2s-1.343 2-3 2c-1.657 0-3-.895-3-2s1.343-2 3-2zM12 18h.01M12 3a2 2 0 00-2 2v14a2 2 0 002 2 2 2 0 002-2V5a2 2 0 00-2-2z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-slate-900 leading-snug">
                Pragmatic Compliance
              </h3>
            </div>
            <p class="text-base text-slate-600 leading-relaxed">
              We deliver clear, **risk-based solutions** that balance regulatory
              expectations with real-world project constraints, ensuring
              compliance supports progress and doesn’t slow it down.
            </p>
          </div>

          <div
            class="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:border-blue-400 hover:-translate-y-1 group"
          >
            <div class="flex items-center gap-4 mb-4">
              <div
                class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 21h4M12 17v4M12 3v4M8 5h8M6 9h12M4 13h16M2 17h20"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-slate-900 leading-snug">
                Integrity & Rigor
              </h3>
            </div>
            <p class="text-base text-slate-600 leading-relaxed">
              Rooted in strong scientific and technical foundations, we approach
              every engagement with **honesty, accuracy,** and a commitment to
              high-quality, audit-proof outcomes.
            </p>
          </div>

          <div
            class="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:border-rose-400 hover:-translate-y-1 group"
          >
            <div class="flex items-center gap-4 mb-4">
              <div
                class="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-6 h-6 text-rose-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-.318-.318L4.318 6.318z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-slate-900 leading-snug">
                Patient Safety First
              </h3>
            </div>
            <p class="text-base text-slate-600 leading-relaxed">
              We embrace emerging technologies while applying **proportionate
              validation practices**, helping clients adopt the best solutions
              safely and effectively, with patient protection at the forefront.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="supported-industries" class="py-24 bg-white scroll-mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 class="text-3xl font-bold text-slate-900 mb-6 leading-tight">
              Specialised support for
              <span class="text-teal-600">regulated industries.</span>
            </h2>

            <p class="text-slate-600 text-lg mb-8 leading-relaxed">
              We partner with organizations across the entire life-science
              innovation lifecycle. Whether you are scaling your first product
              or operating a complex GxP environment, we provide the expertise
              needed for compliant growth.
            </p>

            <div class="flex flex-wrap gap-3">
              <span
                class="px-4 py-2 bg-white rounded-full border border-slate-200 text-sm font-medium text-slate-700 shadow-sm hover:border-teal-400 transition"
                >Biotech & Pharma</span
              >
              <span
                class="px-4 py-2 bg-white rounded-full border border-slate-200 text-sm font-medium text-slate-700 shadow-sm hover:border-teal-400 transition"
                >Cell & Gene Therapy</span
              >
              <span
                class="px-4 py-2 bg-white rounded-full border border-slate-200 text-sm font-medium text-slate-700 shadow-sm hover:border-teal-400 transition"
                >CROs & Labs</span
              >
              <span
                class="px-4 py-2 bg-white rounded-full border border-slate-200 text-sm font-medium text-slate-700 shadow-sm hover:border-teal-400 transition"
                >SaMD Developers</span
              >
            </div>
          </div>

          <div class="relative pt-8 lg:pt-0">
            <div
              class="absolute inset-0 bg-teal-500/10 rounded-3xl opacity-50 blur-xl"
            ></div>

            <div
              class="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-slate-100 relative h-full flex flex-col justify-between"
            >
              <div class="flex items-start gap-4 mb-6">
                <h3 class="text-2xl font-bold text-slate-900 leading-snug pt-1">
                  Tech Platforms & Cloud Providers
                </h3>
              </div>

              <p class="text-slate-600 mb-8">
                This is a complex intersection where compliance meets
                innovation. We specialize in ensuring your technology meets
                rigorous GxP standards.
              </p>

              <ul class="space-y-4">
                <li class="flex items-start gap-3 text-slate-700">
                  <svg
                    class="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <p>
                    IaaS, PaaS, SaaS validation (e.g., AWS, Azure, custom cloud)
                  </p>
                </li>
                <li class="flex items-start gap-3 text-slate-700">
                  <svg
                    class="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <p>
                    AI/ML compliance for regulated life-science applications
                  </p>
                </li>
                <li class="flex items-start gap-3 text-slate-700">
                  <svg
                    class="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <p>Annex 11, FDA 21 CFR Part 11 readiness & remediation</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="why-us" class="py-24 bg-slate-50 scroll-mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-extrabold text-teal-600 mb-4">
            The LQS Advantage
          </h2>
          <p class="text-xl text-slate-600">
            Why regulated businesses choose us to scale their QMS and compliance
            programs.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            class="group bg-white p-6 rounded-xl shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-teal-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
            >
              <svg
                class="w-6 h-6 text-teal-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM3 13h18v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2zM3 21h18"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">
              Broad GxP Expertise
            </h3>
            <p class="text-base text-slate-600 leading-relaxed">
              Hands-on experience in Quality Management and CSV across
              <span class="font-semibold text-teal-700"
                >GMP, GLP, GDP, GCP and GVP</span
              >. We understand regulated companies and their partners.
            </p>
          </div>

          <div
            class="group bg-white p-6 rounded-xl shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-blue-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
            >
              <svg
                class="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.416A11.955 11.955 0 0112 2.944c-1.32.062-2.6.326-3.8.76A12 12 0 004.085 20.463l.006.006.006.006a12 12 0 0015.806.006l.006-.006.006-.006A12 12 0 0019.915 3.584z"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">
              Risk-Based & Scalable
            </h3>
            <p class="text-base text-slate-600 leading-relaxed">
              We focus on proportional, scalable, and defensible quality
              strategies that reduce unnecessary effort, avoid duplication, and
              accelerate delivery.
            </p>
          </div>

          <div
            class="group bg-white p-6 rounded-xl shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-indigo-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
            >
              <svg
                class="w-6 h-6 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 12h14M12 5l7 7-7 7"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">
              Modern Tech Validation
            </h3>
            <p class="text-base text-slate-600 leading-relaxed">
              We understand the reality of validating cloud platforms, AI/ML
              solutions, and modern software from low-impact tools to
              high-criticality systems.
            </p>
          </div>

          <div
            class="group bg-white p-6 rounded-xl shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-amber-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300"
            >
              <svg
                class="w-6 h-6 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">
              Specialist Network
            </h3>
            <p class="text-base text-slate-600 leading-relaxed">
              Beyond consulting, we connect you with a vetted network of
              <span class="font-semibold text-slate-800"
                >GxP consultants and subject-matter experts</span
              >
              to strengthen your team’s delivery capabilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Optional: Simple fade-in animation for hero elements */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 20px, 0);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out;
}
</style>
