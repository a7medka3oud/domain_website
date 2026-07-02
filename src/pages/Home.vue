<template>
  <div>
    <AppHeader />

    <!-- Hero -->
    <section class="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      <!-- Background grid + glow -->
      <div class="absolute inset-0 bg-grid-navy bg-grid opacity-100 pointer-events-none"></div>
      <div class="absolute inset-0 bg-glow-cyan pointer-events-none"></div>

      <!-- Floating accent shapes -->
      <div class="absolute top-1/4 right-10 w-64 h-64 rounded-full pointer-events-none"
           style="background: radial-gradient(circle, rgba(77,225,255,0.04) 0%, transparent 70%); filter: blur(40px);"></div>
      <div class="absolute bottom-1/4 left-10 w-48 h-48 rounded-full pointer-events-none"
           style="background: radial-gradient(circle, rgba(214,178,94,0.05) 0%, transparent 70%); filter: blur(30px);"></div>

      <div class="section-padding max-w-screen-xl mx-auto w-full py-24">
        <!-- Label -->
        <div ref="heroLabel" class="flex items-center gap-3 mb-8">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full border"
               style="background: rgba(77,225,255,0.06); border-color: rgba(77,225,255,0.2);">
            <span class="availability-dot"></span>
            <span class="text-xs font-medium" style="color: #4DE1FF; font-family: 'Manrope', sans-serif;">
              {{ domainCount }} premium domains available
            </span>
          </div>
        </div>

        <!-- Headline -->
        <div ref="heroHeadline" class="mb-6">
          <h1 class="font-display font-bold leading-tight tracking-tight mb-4"
              style="font-size: clamp(2.8rem, 7vw, 5.5rem); letter-spacing: -0.03em; color: #EAF0F6; max-width: 18ch;">
            Names that feel like<br/>
            <span style="color: #4DE1FF;">companies</span> before<br/>
            companies exist.
          </h1>
          <p class="font-body text-lg text-slate max-w-xl leading-relaxed">
            Every name is more than a URL. It is a brand asset, a market signal,
            and a first impression that compounds for years.
          </p>
        </div>

        <!-- Search bar -->
        <div ref="heroSearch" class="max-w-2xl mb-6">
          <DomainSearchBar
            placeholder="Search by name or industry…"
            :result-count="store.filteredDomains.length"
          />
        </div>

        <!-- Quick filters -->
        <div ref="heroChips" class="flex flex-wrap gap-2 mb-14">
          <span class="text-xs text-slate mr-2 self-center">Explore:</span>
          <button
            v-for="chip in quickFilters"
            :key="chip"
            class="filter-chip text-xs"
            @click="goToBrowse(chip)"
          >
            {{ chip }}
          </button>
        </div>

        <!-- Stats row -->
        <div ref="heroStats" class="grid grid-cols-3 gap-6 md:gap-10 max-w-sm">
          <div v-for="stat in stats" :key="stat.label">
            <p class="font-display font-bold text-2xl md:text-3xl tracking-tight text-ice">{{ stat.value }}</p>
            <p class="text-xs text-slate mt-0.5">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <!-- Scroll indicator — hidden on small screens where the hero content
           is naturally taller than the viewport, which would otherwise push
           this into the stats row above it. -->
      <div class="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-40">
        <span class="text-xs text-slate">Scroll</span>
        <div class="w-px h-8 bg-gradient-to-b from-slate to-transparent"></div>
      </div>
    </section>

    <!-- Featured domains -->
    <section class="section-padding max-w-screen-xl mx-auto py-24">
      <div class="flex items-end justify-between mb-10">
        <div>
          <p class="section-label mb-3">Handpicked Selection</p>
          <h2 class="font-display font-semibold text-h2 text-ice tracking-tight">
            Featured Domains
          </h2>
        </div>
        <RouterLink to="/browse" class="btn-secondary text-sm hidden md:inline-flex">
          View All →
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <DomainCard
          v-for="domain in featuredDomains"
          :key="domain.id"
          :domain="domain"
        />
      </div>

      <div class="text-center mt-8 md:hidden">
        <RouterLink to="/browse" class="btn-secondary text-sm inline-flex">
          View All Domains →
        </RouterLink>
      </div>
    </section>

    <!-- Why names matter -->
    <section class="py-24 border-t border-white/5">
      <div class="section-padding max-w-screen-xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p class="section-label mb-4">Philosophy</p>
            <h2 class="font-display font-semibold text-h2 text-ice tracking-tight mb-6">
              Why the right name<br/>changes everything.
            </h2>
            <div class="space-y-4 text-slate text-sm leading-relaxed">
              <p>
                A domain name is the first design decision a company makes.
                Before the logo, before the pitch deck, before the product — there is a name.
              </p>
              <p>
                Premium domains signal credibility instantly. They eliminate the
                cognitive friction of a hyphen, misspelling, or obscure TLD.
                They age well. They compound authority over time.
              </p>
              <p>
                We curate names the way an art advisor curates investments:
                with a long view, a trained eye, and an understanding of what
                makes meaning stick.
              </p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div v-for="point in whyPoints" :key="point.title"
                 class="p-5 rounded-xl2 border border-white/5 transition-all duration-300 hover:border-white/10"
                 style="background: rgba(14,27,46,0.6);">
              <p class="text-xl mb-2">{{ point.icon }}</p>
              <p class="font-display font-semibold text-sm text-ice mb-1">{{ point.title }}</p>
              <p class="text-xs text-slate leading-relaxed">{{ point.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Collections -->
    <section class="py-24 border-t border-white/5">
      <div class="section-padding max-w-screen-xl mx-auto">
        <div class="flex items-end justify-between mb-10">
          <div>
            <p class="section-label mb-3">Curated Sets</p>
            <h2 class="font-display font-semibold text-h2 text-ice tracking-tight">
              Browse by Collection
            </h2>
          </div>
          <RouterLink to="/collections" class="btn-secondary text-sm hidden md:inline-flex">
            All Collections →
          </RouterLink>
        </div>
        <CollectionGrid />
      </div>
    </section>

    <!-- Trust / Transfer -->
    <section class="py-24 border-t border-white/5">
      <div class="section-padding max-w-screen-xl mx-auto">
        <div class="text-center max-w-xl mx-auto mb-12">
          <p class="section-label mb-3">Zero Risk</p>
          <h2 class="font-display font-semibold text-h2 text-ice tracking-tight">
            Secure from offer to ownership.
          </h2>
        </div>
        <TrustBadgeRow />
      </div>
    </section>

    <!-- CTA banner -->
    <section class="py-16 border-t border-white/5">
      <div class="section-padding max-w-screen-xl mx-auto">
        <div class="relative overflow-hidden rounded-2xl p-10 md:p-16 text-center"
             style="background: linear-gradient(135deg, rgba(77,225,255,0.06) 0%, rgba(14,27,46,0.8) 50%, rgba(214,178,94,0.06) 100%); border: 1px solid rgba(77,225,255,0.1);">
          <div class="absolute inset-0 bg-grid-navy bg-grid opacity-50"></div>
          <div class="relative z-10">
            <p class="font-display font-bold text-3xl md:text-4xl text-ice tracking-tight mb-4 max-w-lg mx-auto">
              Find a name that feels like a company before the company exists.
            </p>
            <p class="text-slate mb-8">Join hundreds of founders who found their name on NameVault.</p>
            <div class="flex items-center justify-center gap-3 flex-wrap">
              <RouterLink to="/browse" class="btn-primary">Browse All Domains</RouterLink>
              <RouterLink to="/sell" class="btn-secondary">List Your Domain</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="py-16 border-t border-white/5">
      <div class="section-padding max-w-screen-xl mx-auto">
        <div class="max-w-lg mx-auto text-center">
          <p class="section-label mb-3">Stay ahead</p>
          <h3 class="font-display font-semibold text-2xl text-ice mb-2">New domains, first.</h3>
          <p class="text-slate text-sm mb-6">Get notified when premium names drop. No spam — only names worth knowing.</p>
          <div class="flex gap-2">
            <input
              v-model="email"
              type="email"
              placeholder="your@email.com"
              class="flex-1 px-4 py-3 rounded-xl text-sm font-body text-ice placeholder-slate/40 focus:outline-none focus:ring-1 focus:ring-cyan-accent"
              style="background: rgba(14,27,46,0.8); border: 1px solid rgba(255,255,255,0.08);"
            />
            <button class="btn-primary px-5" @click="subscribe">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import DomainSearchBar from '../components/marketplace/DomainSearchBar.vue'
import DomainCard from '../components/marketplace/DomainCard.vue'
import CollectionGrid from '../components/marketplace/CollectionGrid.vue'
import TrustBadgeRow from '../components/marketplace/TrustBadgeRow.vue'
import { useDomainsStore } from '../stores/domainsStore'
import { RouterLink } from 'vue-router'

const store = useDomainsStore()
const router = useRouter()

const heroLabel = ref<HTMLElement>()
const heroHeadline = ref<HTMLElement>()
const heroSearch = ref<HTMLElement>()
const heroChips = ref<HTMLElement>()
const heroStats = ref<HTMLElement>()
const email = ref('')

const featuredDomains = computed(() => store.featuredDomains)
const domainCount = computed(() => store.domains.length)

const quickFilters = ['Fintech', 'AI', 'Arabic Names', 'Premium One-Word', 'SaaS', 'Food']

const stats = [
  { value: `${domainCount.value}+`, label: 'Curated names' },
  { value: '$2.4K', label: 'Starting price' },
  { value: '100%', label: 'Secure transfer' },
]

const whyPoints = [
  { icon: '◈', title: 'Instant credibility', desc: 'Premium names signal authority before you say a word.' },
  { icon: '◉', title: 'Easier to remember', desc: 'Short, clean names compound word-of-mouth organically.' },
  { icon: '▣', title: 'Built to scale', desc: 'Great names support any pivot, expansion, or rebrand.' },
  { icon: '⬡', title: 'Investment grade', desc: 'Premium domains appreciate over time like scarce assets.' },
]

function goToBrowse(category: string) {
  store.setCategory(category)
  router.push('/browse')
}

function subscribe() {
  if (email.value) {
    email.value = ''
    alert('You\'re on the list. We\'ll notify you when new domains drop.')
  }
}

onMounted(() => {
  if (!heroLabel.value || !heroHeadline.value || !heroSearch.value || !heroChips.value || !heroStats.value) {
    return
  }

  // GSAP entrance animation
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(heroLabel.value,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6 }
  )
  .fromTo(heroHeadline.value,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8 },
    '-=0.3'
  )
  .fromTo(heroSearch.value,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6 },
    '-=0.4'
  )
  .fromTo(heroChips.value,
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.5 },
    '-=0.3'
  )
  .fromTo(heroStats.value,
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.5 },
    '-=0.2'
  )
})
</script>
