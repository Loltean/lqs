<script setup lang="ts">
import { ref } from "vue";
import { useHead } from "#imports"; // Assuming Nuxt 3 useHead auto-import

// --- Form Logic (Copied from your previous component) ---
const name = ref("");
const email = ref("");
const message = ref("");
const file = ref<File | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);
const isSubmitting = ref(false);
const success = ref(false);
const error = ref<string | null>(null);

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB in bytes

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const selectedFile = target.files?.[0] ?? null;

  if (selectedFile && selectedFile.size > MAX_FILE_SIZE) {
    error.value =
      "CV file size cannot exceed 5MB. Please choose a smaller file.";
    file.value = null;
    if (fileInputRef.value) fileInputRef.value.value = "";
    return;
  }

  error.value = null;
  file.value = selectedFile;
};

const submit = async () => {
  isSubmitting.value = true;
  success.value = false;
  error.value = null;

  try {
    const formData = new FormData();
    formData.append("name", name.value);
    formData.append("email", email.value);
    formData.append("message", message.value);
    if (file.value) formData.append("cv", file.value);

    // Assuming '/api/contact' is the correct Nuxt server endpoint
    await $fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    success.value = true;

    // Clear all fields and state on success
    name.value = "";
    email.value = "";
    message.value = "";
    file.value = null;

    if (fileInputRef.value) {
      fileInputRef.value.value = "";
    }
  } catch (e) {
    console.error("Submission error:", e);
    error.value =
      "Something went wrong. Please check your network and try again.";
  } finally {
    isSubmitting.value = false;
  }
};

// --- Page Metadata ---
useHead({
  title: "LQS – Contact & Enquiries",
  meta: [
    {
      name: "description",
      content:
        "Contact LQS to discuss compliance consulting, IT validation, or talent sourcing. Attach your CV for interim QA roles.",
    },
  ],
});
</script>

<template>
  <div class="min-h-screen">
    <section class="pt-32 pb-20 bg-white border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1
          class="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight"
        >
          Let's Start the <span class="text-teal-600">Conversation</span>
        </h1>
        <p class="text-xl text-slate-600 max-w-3xl mx-auto">
          We look forward to hearing about your regulatory challenges and
          compliance objectives.
        </p>
      </div>
    </section>

    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <div
          class="max-w-xl w-full p-8 bg-white rounded-2xl shadow-xl border border-slate-100"
        >
          <header class="mb-6">
            <h2 class="text-3xl font-extrabold text-slate-900 mb-2">
              Contact LQS
            </h2>
            <p class="text-base text-slate-600">
              Share your requirements or request an introductory conversation.
              You can also attach a PDF CV if you’re exploring interim or
              fractional QA roles.
            </p>
          </header>

          <form @submit.prevent="submit" class="space-y-4">
            <div class="space-y-1">
              <label for="name" class="text-xs font-medium text-slate-700"
                >Name</label
              >
              <input
                id="name"
                v-model="name"
                type="text"
                required
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
              />
            </div>

            <div class="space-y-1">
              <label for="email" class="text-xs font-medium text-slate-700"
                >Email</label
              >
              <input
                id="email"
                v-model="email"
                type="email"
                required
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
              />
            </div>

            <div class="space-y-1">
              <label for="message" class="text-xs font-medium text-slate-700"
                >Message</label
              >
              <textarea
                id="message"
                v-model="message"
                rows="5"
                required
                class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
              />
            </div>

            <div class="space-y-1">
              <label for="file-cv" class="text-xs font-medium text-slate-700">
                Attach CV (PDF, optional, Max 5MB)
              </label>
              <input
                id="file-cv"
                ref="fileInputRef"
                type="file"
                accept="application/pdf"
                @change="onFileChange"
                class="block w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
              />
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="inline-flex items-center justify-center rounded-full bg-teal-600 text-white text-base px-6 py-2.5 font-semibold disabled:opacity-60 disabled:cursor-not-allowed hover:bg-teal-700 transition"
            >
              <span v-if="isSubmitting">Sending…</span>
              <span v-else>Send message</span>
            </button>

            <p v-if="success" class="text-sm text-emerald-600 font-medium">
              Thanks – we’ve received your message and will be in touch.
            </p>
            <p v-if="error" class="text-sm text-red-600 font-medium">
              {{ error }}
            </p>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
