<template>
  <div>
    <AppHeader />
    <div class="pt-24 pb-24 min-h-screen">

      <!-- Not found -->
      <div v-if="!domain" class="section-padding max-w-screen-xl mx-auto py-24 text-center">
        <p class="font-display text-2xl text-ice mb-3">Domain not found</p>
        <RouterLink to="/browse" class="btn-primary text-sm inline-flex">Back to Browse</RouterLink>
      </div>

      <template v-else>
        <!-- Back nav -->
        <div class="section-padding max-w-screen-xl mx-auto pt-8 pb-4">
          <RouterLink to="/browse"
            class="inline-flex items-center gap-2 text-sm text-slate hover:text-ice transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            All Domains
          </RouterLink>
        </div>

        <!-- Hero section -->
        <div class="section-padding max-w-screen-xl mx-auto py-12">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <!-- Left: Domain info -->
            <div>
              <!-- Badges -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span v-if="domain.isPremium" class="badge-premium"><span>◈</span> Premium</span>
                <span v-if="domain.isOneWord" class="badge-gold">One-Word</span>
                <span class="badge-available"><span class="availability-dot mr-1"></span> Available</span>
                <span v-for="cat in domain.category.slice(0, 3)" :key="cat" class="badge-category">{{ cat }}</span>
              </div>

              <!-- Domain name — the hero element. Font size scales down for
                   longer names so a 12-character name like "EgyptFintech"
                   never collides with the .tld next to it. -->
              <div class="mb-8">
                <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0 mb-3">
                  <h1 class="font-display font-bold tracking-tight break-words" ref="domainNameRef"
                      :style="{ fontSize: heroNameSize, letterSpacing: '-0.04em', color: '#EAF0F6', lineHeight: 1 }">
                    {{ domain.name }}
                  </h1>
                  <span class="font-display font-light text-slate" :style="{ fontSize: heroTldSize, lineHeight: 1 }">
                    {{ domain.tld }}
                  </span>
                </div>
                <div class="flex items-center gap-4">
                  <div class="flex items-center gap-2">
                    <span class="availability-dot"></span>
                    <span class="text-slate text-sm">Available for immediate transfer</span>
                  </div>
                  <span class="text-slate/40">·</span>
                  <span class="text-slate text-sm">Listed {{ domain.registered }}</span>
                </div>
              </div>

              <!-- Price + CTA -->
              <div class="flex flex-wrap items-center gap-4 mb-10 p-5 rounded-xl2 border border-white/8"
                   style="background: rgba(14,27,46,0.6);">
                <div>
                  <p class="text-xs text-slate mb-1">Listed price</p>
                  <p class="font-display font-bold text-4xl tracking-tight"
                     :class="{ 'shimmer-text': domain.isPremium }"
                     :style="!domain.isPremium ? { color: '#EAF0F6' } : {}">
                    ${{ domain.price.toLocaleString() }}
                  </p>
                </div>
                <div class="flex gap-3 flex-1 justify-end flex-wrap">
                  <button class="btn-gold">Buy Now</button>
                  <button class="btn-secondary">Make an Offer</button>
                </div>
              </div>

              <!-- Name Score -->
              <div class="mb-8">
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-2">
                    <span class="section-label text-xs">NameScore™</span>
                    <div class="w-4 h-4 rounded-full flex items-center justify-center text-xs cursor-help"
                         style="background: rgba(77,225,255,0.1); color: #4DE1FF;" title="Composite score: length, memorability, brandability, TLD value">
                      ?
                    </div>
                  </div>
                  <span class="font-display font-semibold text-xl" style="color: #4DE1FF;">
                    {{ domain.nameScore }}/100
                  </span>
                </div>
                <div class="name-score-track">
                  <div class="name-score-fill" :style="{ width: `${domain.nameScore}%` }"></div>
                </div>
                <div class="flex justify-between mt-1.5">
                  <span class="text-xs text-slate">Weak</span>
                  <span class="text-xs text-slate">Strong</span>
                </div>
              </div>

              <!-- Tone -->
              <div class="mb-6">
                <p class="section-label text-xs mb-2">Brand Tone</p>
                <p class="text-ice text-sm">{{ domain.tone }}</p>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in domain.tags" :key="tag" class="badge-category">{{ tag }}</span>
              </div>
            </div>

            <!-- Right: Brand analysis -->
            <div class="space-y-5">
              <!-- Why it works -->
              <div class="p-5 rounded-xl2 border border-white/8"
                   style="background: rgba(14,27,46,0.6);">
                <p class="section-label text-xs mb-3">Why It Works</p>
                <p class="text-ice text-sm leading-relaxed">{{ domain.whyItWorks }}</p>
              </div>

              <!-- Best for -->
              <div class="p-5 rounded-xl2 border border-white/8"
                   style="background: rgba(14,27,46,0.6);">
                <p class="section-label text-xs mb-3">Best For</p>
                <ul class="space-y-2">
                  <li v-for="use in domain.bestFor" :key="use"
                      class="flex items-center gap-2 text-sm text-ice">
                    <span class="w-1.5 h-1.5 rounded-full flex-shrink-0" style="background: #4DE1FF;"></span>
                    {{ use }}
                  </li>
                </ul>
              </div>

              <!-- Brand ideas -->
              <div class="p-5 rounded-xl2 border border-white/8"
                   style="background: rgba(14,27,46,0.6);">
                <p class="section-label text-xs mb-3">Brand Ideas</p>
                <ul class="space-y-2">
                  <li v-for="idea in domain.brandIdeas" :key="idea"
                      class="flex items-center gap-2 text-sm text-slate leading-relaxed">
                    <span class="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-40" style="background: #7C8A96;"></span>
                    {{ idea }}
                  </li>
                </ul>
              </div>

              <!-- Taglines -->
              <div class="p-5 rounded-xl2 border border-white/8"
                   style="background: rgba(14,27,46,0.6);">
                <p class="section-label text-xs mb-3">Potential Taglines</p>
                <div class="space-y-2">
                  <div v-for="tagline in domain.potentialTaglines" :key="tagline"
                       class="px-3 py-2 rounded-xl text-sm italic text-ice/80"
                       style="background: rgba(77,225,255,0.04); border: 1px solid rgba(77,225,255,0.1);">
                    "{{ tagline }}"
                  </div>
                </div>
              </div>

              <!-- Logo style -->
              <div class="p-5 rounded-xl2 border border-white/8"
                   style="background: rgba(14,27,46,0.6);">
                <p class="section-label text-xs mb-3">Possible Logo Direction</p>
                <p class="text-slate text-sm leading-relaxed">{{ domain.logoStyle }}</p>
              </div>

              <!-- Brand mockup preview -->
              <div class="p-5 rounded-xl2 border border-white/8 overflow-hidden"
                   style="background: rgba(14,27,46,0.6);">
                <p class="section-label text-xs mb-4">Brand Mockup Preview</p>
                <div class="rounded-xl overflow-hidden p-6 text-center"
                     style="background: #F5F5F5;">
                  <div class="inline-flex items-center gap-2 px-4 py-2 rounded-xl mb-3"
                       :style="{ background: mockupBgColor }">
                    <div class="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                         :style="{ background: mockupAccent }">
                      {{ domain.name[0] }}
                    </div>
                    <span class="font-bold text-sm" :style="{ color: mockupText }">
                      {{ domain.name }}<span class="opacity-50 font-normal">{{ domain.tld }}</span>
                    </span>
                  </div>
                  <p class="text-gray-400 text-xs">{{ domain.potentialTaglines[0] }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- More domains -->
        <div class="section-padding max-w-screen-xl mx-auto mt-16 pt-16 border-t border-white/5">
          <p class="section-label mb-3">You May Also Like</p>
          <h2 class="font-display font-semibold text-2xl text-ice mb-8 tracking-tight">Similar Domains</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <DomainCard
              v-for="d in relatedDomains"
              :key="d.id"
              :domain="d"
            />
          </div>
        </div>
      </template>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { gsap } from 'gsap'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import DomainCard from '../components/marketplace/DomainCard.vue'
import { useDomainsStore } from '../stores/domainsStore'

const route = useRoute()
const store = useDomainsStore()
const domainNameRef = ref<HTMLElement>()

const domain = computed(() => store.getDomainById(route.params.id as string))

const relatedDomains = computed(() => {
  if (!domain.value) return []
  return store.domains
    .filter(d =>
      d.id !== domain.value!.id &&
      d.category.some(c => domain.value!.category.includes(c))
    )
    .slice(0, 3)
})

const mockupBgColor = computed(() => {
  if (!domain.value) return '#07111F'
  return domain.value.isPremium ? '#1a1006' : '#070e1f'
})
const mockupAccent = computed(() => {
  if (!domain.value) return '#4DE1FF'
  return domain.value.isPremium ? '#D6B25E' : '#4DE1FF'
})
const mockupText = computed(() => {
  if (!domain.value) return '#EAF0F6'
  return domain.value.isPremium ? '#D6B25E' : '#4DE1FF'
})

// The hero name is the page's signature element, so short names (Zeyt,
// Nuqta) get the full dramatic treatment while longer names (EgyptFintech,
// SunnahHealth) step down in size — this keeps every domain name reading
// as one confident, unbroken word next to its .tld instead of overflowing
// or colliding with it.
const heroNameSize = computed(() => {
  const len = domain.value?.name.length ?? 8
  if (len <= 6) return 'clamp(2.75rem, 9vw, 6rem)'
  if (len <= 9) return 'clamp(2.5rem, 7.5vw, 4.75rem)'
  return 'clamp(2.25rem, 6vw, 3.75rem)'
})

const heroTldSize = computed(() => {
  const len = domain.value?.name.length ?? 8
  if (len <= 6) return 'clamp(1.5rem, 3.2vw, 2.25rem)'
  if (len <= 9) return 'clamp(1.35rem, 2.6vw, 1.875rem)'
  return 'clamp(1.25rem, 2.2vw, 1.5rem)'
})

onMounted(() => {
  if (domainNameRef.value) {
    gsap.fromTo(domainNameRef.value,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
    )
  }
})
</script>
