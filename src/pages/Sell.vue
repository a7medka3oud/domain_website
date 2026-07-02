<template>
  <div>
    <AppHeader />
    <div class="pt-24 pb-24">
      <div class="section-padding max-w-screen-xl mx-auto">
        <!-- Header -->
        <div class="py-16 max-w-xl">
          <p class="section-label mb-4">For Sellers</p>
          <h1 class="font-display font-bold text-h1 text-ice tracking-tight mb-4">
            List your domain.
          </h1>
          <p class="text-slate text-lg leading-relaxed">
            We present your domain like a brand asset — not a URL in a list.
            If it meets our standards, we'll write the copy, assign a NameScore,
            and market it to serious buyers.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <!-- Form -->
          <div>
            <form class="space-y-5" @submit.prevent="submit">
              <div>
                <label class="block text-xs text-slate mb-1.5 font-medium uppercase tracking-wider">
                  Domain Name *
                </label>
                <input v-model="form.domain" type="text" placeholder="e.g. AtlasPro.com"
                       class="form-input" required />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs text-slate mb-1.5 font-medium uppercase tracking-wider">
                    Your Asking Price (USD)
                  </label>
                  <input v-model="form.price" type="number" placeholder="e.g. 5000"
                         class="form-input" />
                </div>
                <div>
                  <label class="block text-xs text-slate mb-1.5 font-medium uppercase tracking-wider">
                    Registered Year
                  </label>
                  <input v-model="form.year" type="number" placeholder="e.g. 2020"
                         class="form-input" />
                </div>
              </div>

              <div>
                <label class="block text-xs text-slate mb-1.5 font-medium uppercase tracking-wider">
                  Category / Industry
                </label>
                <input v-model="form.category" type="text" placeholder="e.g. Fintech, SaaS, Food, Arabic"
                       class="form-input" />
              </div>

              <div>
                <label class="block text-xs text-slate mb-1.5 font-medium uppercase tracking-wider">
                  Why is this name valuable? (optional)
                </label>
                <textarea v-model="form.note" rows="4"
                          placeholder="Tell us what makes this domain special. Short words? Arabic origin? One-word? Industry alignment?"
                          class="form-input resize-none"></textarea>
              </div>

              <div>
                <label class="block text-xs text-slate mb-1.5 font-medium uppercase tracking-wider">
                  Your Email *
                </label>
                <input v-model="form.email" type="email" placeholder="you@email.com"
                       class="form-input" required />
              </div>

              <button type="submit" class="btn-primary w-full justify-center py-3.5">
                Submit Domain for Review
              </button>

              <p class="text-xs text-slate text-center leading-relaxed">
                We review all submissions in 3–5 business days.
                15% commission on successful sale. Zero upfront cost.
              </p>
            </form>
          </div>

          <!-- Why list with us -->
          <div class="space-y-6">
            <div>
              <h2 class="font-display font-semibold text-xl text-ice mb-4">Why list on NameVault?</h2>
              <div class="space-y-3">
                <div v-for="point in whySell" :key="point.title"
                     class="flex gap-4 p-4 rounded-xl border border-white/5"
                     style="background: rgba(14,27,46,0.5);">
                  <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base"
                       style="background: rgba(214,178,94,0.08); border: 1px solid rgba(214,178,94,0.15); color: #D6B25E;">
                    {{ point.icon }}
                  </div>
                  <div>
                    <p class="font-display font-semibold text-sm text-ice mb-1">{{ point.title }}</p>
                    <p class="text-xs text-slate leading-relaxed">{{ point.desc }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Stats -->
            <div class="p-6 rounded-2xl border border-white/8"
                 style="background: rgba(214,178,94,0.04);">
              <p class="section-label mb-4 text-xs" style="color: #D6B25E;">What we accept</p>
              <div class="space-y-3">
                <div v-for="crit in criteria" :key="crit" class="flex items-center gap-2 text-sm text-ice">
                  <span class="w-1.5 h-1.5 rounded-full flex-shrink-0" style="background: #D6B25E;"></span>
                  {{ crit }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'

const form = reactive({
  domain: '',
  price: '',
  year: '',
  category: '',
  note: '',
  email: ''
})

function submit() {
  alert(`Thank you! We've received ${form.domain} for review. We'll be in touch within 3–5 business days.`)
  Object.assign(form, { domain: '', price: '', year: '', category: '', note: '', email: '' })
}

const whySell = [
  { icon: '◈', title: 'Premium presentation', desc: 'Your domain gets full brand copy, NameScore, and a dedicated detail page — not just a listing in a table.' },
  { icon: '◉', title: 'Serious buyers', desc: 'Our audience is founders, investors, and brand teams. People with intent, not browsers.' },
  { icon: '▣', title: 'Escrow protection', desc: 'All transactions are secured. You get paid once the buyer confirms receipt.' },
  { icon: '⬡', title: 'No upfront cost', desc: '15% commission only on successful sale. Zero listing fee. Zero risk.' },
]

const criteria = [
  'Domains with strong branding potential',
  'Short names (under 10 characters preferred)',
  'Meaningful Arabic-origin domains',
  '.com, .io, .ai, .co TLDs',
  'One-word or clean two-word combinations',
  'Industry-specific names with clear market fit',
]
</script>

<style scoped>
.form-input {
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  background: rgba(14, 27, 46, 0.8);
  border: 1px solid rgba(255,255,255,0.08);
  color: #EAF0F6;
  font-size: 14px;
  font-family: 'Manrope', sans-serif;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.form-input:focus {
  outline: none;
  border-color: rgba(77,225,255,0.3);
  box-shadow: 0 0 0 3px rgba(77,225,255,0.08);
}
.form-input::placeholder {
  color: rgba(124,138,150,0.5);
}
</style>
