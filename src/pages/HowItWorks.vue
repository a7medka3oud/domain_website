<template>
  <div>
    <AppHeader />
    <div class="pt-24 pb-24">
      <!-- Header -->
      <div class="section-padding max-w-screen-xl mx-auto py-16 text-center max-w-2xl mx-auto">
        <p class="section-label mb-4">The Process</p>
        <h1 class="font-display font-bold text-h1 text-ice tracking-tight mb-4">
          How NameVault works.
        </h1>
        <p class="text-slate text-lg leading-relaxed">
          From first click to owning your domain — a secure, guided experience every time.
        </p>
      </div>

      <!-- Steps -->
      <div class="section-padding max-w-screen-xl mx-auto py-16">
        <div class="max-w-3xl mx-auto space-y-3">
          <div v-for="(step, i) in steps" :key="step.title"
               class="flex gap-6 p-6 rounded-2xl border border-white/5 transition-all duration-300 hover:border-white/10 group"
               style="background: rgba(14,27,46,0.5);">
            <div class="flex-shrink-0">
              <div class="w-11 h-11 rounded-2xl flex items-center justify-center font-display font-bold text-base transition-all duration-300 group-hover:scale-110"
                   :style="{ background: `rgba(77,225,255,0.08)`, border: '1px solid rgba(77,225,255,0.2)', color: '#4DE1FF' }">
                {{ String(i + 1).padStart(2, '0') }}
              </div>
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <h3 class="font-display font-semibold text-lg text-ice">{{ step.title }}</h3>
                <span class="text-slate text-lg">{{ step.icon }}</span>
              </div>
              <p class="text-slate text-sm leading-relaxed">{{ step.desc }}</p>
              <div v-if="step.detail" class="mt-3 px-3 py-2 rounded-xl text-xs text-slate/70"
                   style="background: rgba(77,225,255,0.04); border: 1px solid rgba(77,225,255,0.08);">
                {{ step.detail }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Transfer details -->
      <div class="section-padding max-w-screen-xl mx-auto py-12 border-t border-white/5">
        <div class="max-w-3xl mx-auto">
          <h2 class="font-display font-semibold text-2xl text-ice mb-8">
            Transfer & Ownership
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="detail in transferDetails" :key="detail.title"
                 class="p-5 rounded-xl2 border border-white/5"
                 style="background: rgba(14,27,46,0.5);">
              <p class="text-xl mb-3">{{ detail.icon }}</p>
              <p class="font-display font-semibold text-sm text-ice mb-1">{{ detail.title }}</p>
              <p class="text-xs text-slate leading-relaxed">{{ detail.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="section-padding max-w-screen-xl mx-auto py-12">
        <div class="max-w-3xl mx-auto text-center p-10 rounded-2xl border border-white/5"
             style="background: rgba(14,27,46,0.5);">
          <h2 class="font-display font-semibold text-2xl text-ice mb-3">Ready to find your name?</h2>
          <p class="text-slate text-sm mb-6">Browse our curated collection and claim your brand asset today.</p>
          <RouterLink to="/browse" class="btn-primary inline-flex">Browse All Domains</RouterLink>
        </div>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'

const steps = [
  {
    title: 'Browse & Discover',
    icon: '◉',
    desc: 'Search by name, industry, tone, or use case. Use our NameScore to quickly evaluate quality. Every domain includes full brand analysis: taglines, use cases, and logo direction.',
    detail: null
  },
  {
    title: 'Choose: Buy Now or Make an Offer',
    icon: '◈',
    desc: '"Buy Now" domains transfer at the listed price. "Make an Offer" domains open a negotiation window — the seller typically responds within 48 hours.',
    detail: 'Most offers within 20% of list price are accepted within 24 hours.'
  },
  {
    title: 'Secure Payment via Escrow',
    icon: '🔒',
    desc: 'Your payment is held securely by a licensed escrow provider — not released to the seller until you confirm domain ownership. Zero risk for buyers.',
    detail: 'Payment methods: credit card, wire transfer, or crypto.'
  },
  {
    title: 'Domain Transfer Initiated',
    icon: '▣',
    desc: 'Once payment clears, we initiate the transfer through the domain\'s current registrar. You\'ll receive an authorization code or push invitation depending on the TLD.',
    detail: 'ICANN transfers typically take 5–7 days. Same-registrar: under 24 hours.'
  },
  {
    title: 'Confirm Ownership',
    icon: '✓',
    desc: 'You confirm receipt of the domain in your account. Escrow releases payment to the seller. You now own the domain — plus all brand copy we created for it.',
    detail: null
  },
]

const transferDetails = [
  { icon: '🌐', title: 'ICANN Transfers', desc: 'Standard between registrars. Takes 5–7 business days. You\'ll receive an AUTH code by email to approve.' },
  { icon: '⚡', title: 'Push Transfers', desc: 'Instant transfers within the same registrar (e.g., GoDaddy to GoDaddy). Usually complete within 24 hours.' },
  { icon: '◎', title: 'What You Own', desc: 'Full domain ownership. Registrar login credentials. All brand copy (taglines, logo direction, use cases).' },
  { icon: '◈', title: 'Renewal & Hosting', desc: 'Domains are transferred unlocked. You choose your registrar, renewal settings, and DNS configuration.' },
]
</script>
