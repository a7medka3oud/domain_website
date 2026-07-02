<template>
  <div>
    <AppHeader />
    <div class="pt-24 pb-24">
      <div class="section-padding max-w-screen-xl mx-auto">
        <!-- Header -->
        <div class="py-16 max-w-xl">
          <p class="section-label mb-4">Support</p>
          <h1 class="font-display font-bold text-h1 text-ice tracking-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p class="text-slate text-lg leading-relaxed">
            Everything you need to know about buying, selling, and transferring premium domains.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <!-- Category nav -->
          <div class="lg:col-span-1">
            <div class="sticky top-24 space-y-1">
              <button
                v-for="cat in categories"
                :key="cat.id"
                class="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                :style="{
                  color: activeCategory === cat.id ? '#4DE1FF' : 'rgba(124,138,150,0.8)',
                  background: activeCategory === cat.id ? 'rgba(77,225,255,0.08)' : 'transparent',
                  borderLeft: activeCategory === cat.id ? '2px solid #4DE1FF' : '2px solid transparent'
                }"
                @click="activeCategory = cat.id"
              >
                {{ cat.label }}
              </button>
            </div>
          </div>

          <!-- FAQ content -->
          <div class="lg:col-span-3">
            <FAQAccordion :faqs="filteredFAQs" />

            <!-- Contact -->
            <div class="mt-10 p-6 rounded-2xl border border-white/5"
                 style="background: rgba(14,27,46,0.5);">
              <p class="font-display font-semibold text-ice mb-2">Still have questions?</p>
              <p class="text-slate text-sm mb-4 leading-relaxed">
                We're real people who care about your purchase. Reach out and we'll get back within 24 hours.
              </p>
              <a href="mailto:hello@namevault.co" class="btn-secondary text-sm inline-flex">
                Contact Support →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import FAQAccordion from '../components/common/FAQAccordion.vue'
import faqsData from '../data/faq'

const activeCategory = ref<string>('all')

const categories = [
  { id: 'all', label: 'All Questions' },
  { id: 'buying', label: 'Buying' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'transfer', label: 'Transfer' },
  { id: 'selling', label: 'Selling' },
]

const filteredFAQs = computed(() => {
  if (activeCategory.value === 'all') return faqsData
  return faqsData.filter(f => f.category === activeCategory.value)
})
</script>
