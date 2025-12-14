<template>
  <div class="min-h-screen">
    <section class="pt-32 pb-20 bg-white border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1
          class="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight"
        >
          Real-World <span class="text-teal-600">Impact</span>
        </h1>
        <p class="text-xl text-slate-600 max-w-3xl mx-auto">
          Explore examples of how LQS supports regulated organizations in
          tackling complex validation, quality, and compliance challenges to
          enable compliant growth.
        </p>
      </div>
    </section>

    <section id="case-studies" class="py-24 bg-slate-50 scroll-mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        <div
          id="study-1"
          class="bg-white rounded-3xl p-6 lg:p-12 shadow-2xl border border-slate-100"
        >
          <div class="mb-10 pb-6 border-b-4 border-teal-600">
            <span
              class="inline-block text-sm font-semibold text-teal-600 uppercase tracking-widest mb-2"
            >
              Case Study 1: GCP & AI
            </span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900">
              AI-Driven Digital Imaging Platform Validation
            </h2>
            <p class="text-lg text-slate-600 mt-2">
              Supporting a GxP organization's shift to cloud-based, AI-driven
              clinical studies.
            </p>
          </div>

          <div
            class="grid lg:grid-cols-2 gap-10 border-b border-slate-200 pb-10 mb-10"
          >
            <div>
              <h3
                class="text-2xl font-bold text-red-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856a2 2 0 001.996-2.126l.85-8.156A2 2 0 0018.856 3H5.144a2 2 0 00-1.996 1.848l-.85 8.156A2 2 0 005.062 19h13.876a2 2 0 001.996-2.126z"
                  ></path>
                </svg>
                The Challenge
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="challenge in [
                    'No unified validation strategy for legacy and next-generation systems',
                    'Multiple cloud (Azure) and on-premise solutions requiring alignment',
                    'Infrastructure qualification and application/tool validation',
                    'Lack of internal expertise in CSV/CSA and data integrity',
                    'Ongoing deployments of the legacy platform in live clinical studies',
                    'Need for a multi-year validation roadmap that could scale with product development',
                    'Training gaps across technical, clinical, and leadership teams',
                  ]"
                  :key="challenge"
                  class="flex items-start"
                >
                  {{ challenge }}
                </li>
              </ul>
            </div>

            <div>
              <h3
                class="text-2xl font-bold text-teal-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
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
                What LQS Did
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="action in [
                    'Developed and delivered a complete SDLC and validation framework (policy, SOPs, templates)',
                    'Designed and executed the validation package for a custom-built, end-to-end brain image analysis platform hosted on **Microsoft Azure**',
                    'Ensured all systems met **GCP, Annex 11 and Part 11** requirements using a risk-based approach',
                    'Delivered organisation-wide training on GxP, CSV/CSA, and data integrity',
                    'Led validation and lifecycle management for the legacy platform and its AI/ML plugins',
                    'Created and presented a multi-year CSV roadmap to executive leadership',
                  ]"
                  :key="action"
                  class="flex items-start"
                >
                  <span v-html="action"></span>
                </li>
              </ul>
            </div>
          </div>

          <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2">
              <h3
                class="text-2xl font-bold text-green-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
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
                Solution Delivered
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="solution in [
                    'A comprehensive, **risk-based validation framework** covering all imaging systems and AI/ML components',
                    'A fully validated **cloud-based analysis platform** fit for regulatory inspections',
                    'An integrated SDLC–CSV/CSA process aligned with GxP expectations',
                    'A workforce trained and aligned with GxP, CSV/CSA and data integrity principles',
                  ]"
                  :key="solution"
                  class="flex items-start"
                >
                  <span v-html="solution"></span>
                </li>
              </ul>
            </div>

            <div class="lg:col-span-3">
              <h3
                class="text-2xl font-bold text-teal-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                  ></path>
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
                  ></path>
                </svg>
                Detailed Results
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="result in [
                    'Successful validation sign-offs for legacy and next-generation platforms',
                    'A clear long-term validation strategy enabling predictable, compliant development',
                    'Strengthened compliance posture for upcoming GCP inspections',
                    'Improved internal capability through targeted training',
                    'A scalable validation roadmap guiding delivery for future years',
                    'Increased confidence in AI/ML tool validation and reduced duplication',
                  ]"
                  :key="result"
                  class="flex items-start"
                >
                  {{ result }}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          id="study-2"
          class="bg-white rounded-3xl p-6 lg:p-12 shadow-2xl border border-slate-100"
        >
          <div class="mb-10 pb-6 border-b-4 border-indigo-600">
            <span
              class="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-2"
            >
              Case Study 2: ATMP & Scale-Up
            </span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900">
              ATMP Commercial Readiness & Inspection Support
            </h2>
            <p class="text-lg text-slate-600 mt-2">
              Strengthening CSV methodology and validating critical systems
              ahead of BLA submissions and global regulatory inspections.
            </p>
          </div>

          <div
            class="grid lg:grid-cols-2 gap-10 border-b border-slate-200 pb-10 mb-10"
          >
            <div>
              <h3
                class="text-2xl font-bold text-red-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856a2 2 0 001.996-2.126l.85-8.156A2 2 0 0018.856 3H5.144a2 2 0 00-1.996 1.848l-.85 8.156A2 2 0 005.062 19h13.876a2 2 0 001.996-2.126z"
                  ></path>
                </svg>
                The Challenge
              </h3>
              <p class="text-slate-700 font-medium mb-3">
                The ATMP organisation was preparing for BLA submissions and
                upcoming FDA, MHRA and EMA inspections.
              </p>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="challenge in [
                    'Existing validation framework showed potential compliance gaps',
                    'Needed to implement and validate new critical systems (cell orchestration, eBRs, automated monitoring)',
                    'Internal teams were new to validation processes',
                    'No unified CSV methodology across departments or vendors',
                  ]"
                  :key="challenge"
                  class="flex items-start"
                >
                  {{ challenge }}
                </li>
              </ul>
            </div>

            <div>
              <h3
                class="text-2xl font-bold text-indigo-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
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
                What LQS Did
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="action in [
                    'Conducted an internal audit of the CSV process focusing on data integrity and regulatory alignment',
                    'Led key CAPEX system implementation projects from a Quality perspective',
                    'Worked with vendors and business owners to define validation responsibilities and embed CSA principles',
                    'Collaborated across departments to define a pragmatic, standardised validation approach',
                    'Performed supplier qualification audits',
                    'Built internal capability through coaching, mentoring and ongoing stakeholder engagement',
                  ]"
                  :key="action"
                  class="flex items-start"
                >
                  {{ action }}
                </li>
              </ul>
            </div>
          </div>

          <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2">
              <h3
                class="text-2xl font-bold text-green-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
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
                Solution Delivered
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="solution in [
                    'A **strengthened, unified CSV/CSA framework** aligned with regulatory expectations for commercial readiness',
                    'Risk-based validation strategies for multiple high-impact systems',
                    'Improved organisational consistency in validation practices',
                  ]"
                  :key="solution"
                  class="flex items-start"
                >
                  <span v-html="solution"></span>
                </li>
              </ul>
            </div>

            <div class="lg:col-span-3">
              <h3
                class="text-2xl font-bold text-teal-700 mb-4 flex items-center gap-3"
              >
                <svg
                  class="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                  ></path>
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
                  ></path>
                </svg>
                Detailed Results
              </h3>
              <ul class="space-y-3 text-slate-700">
                <li
                  v-for="result in [
                    'Successful validation of critical ATMP systems essential for commercial operations',
                    'Enhanced organisational maturity in CSV, quality and system ownership',
                    'Reduced compliance gaps and increased inspection readiness',
                    'Regulatory licences granted, supporting the company’s commercial launch',
                  ]"
                  :key="result"
                  class="flex items-start"
                >
                  {{ result }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from "#imports";

// Metadata based on your input
useHead({
  title: "LQS - Case Studies",
  meta: [
    {
      name: "description",
      content:
        "Real-world examples of how LQS supports regulated organisations with validation, quality, and compliance challenges.",
    },
  ],
});
</script>
