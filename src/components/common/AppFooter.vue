<template>
  <footer class="border-t border-white/5 mt-24">
    <div class="section-padding max-w-screen-xl mx-auto py-16">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
        <!-- Brand -->
        <div class="md:col-span-2">
          <RouterLink to="/" class="inline-flex items-center gap-2.5 mb-4">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center"
                 style="background: linear-gradient(135deg, rgba(77,225,255,0.15), rgba(77,225,255,0.3)); border: 1px solid rgba(77,225,255,0.3);">
              <span style="color: #4DE1FF; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 14px;">N</span>
            </div>
            <span style="font-family: 'Space Grotesk', sans-serif; font-weight: 600; color: #EAF0F6; font-size: 18px;">
              Name<span style="color: #4DE1FF;">Vault</span>
            </span>
          </RouterLink>
          <p class="text-slate text-sm leading-relaxed max-w-xs">
            Premium domains curated for founders, builders, and brand creators.
            Every name is more than a URL — it is a brand asset.
          </p>
          <div class="flex items-center gap-3 mt-6">
            <a href="#" class="footer-social-btn" aria-label="Twitter">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" class="footer-social-btn" aria-label="LinkedIn">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Links -->
        <div>
          <p class="section-label mb-4">Marketplace</p>
          <ul class="space-y-3">
            <li><RouterLink to="/browse" class="footer-link">Browse All Domains</RouterLink></li>
            <li><RouterLink to="/collections" class="footer-link">Collections</RouterLink></li>
            <li><RouterLink to="/sell" class="footer-link">Sell Your Domain</RouterLink></li>
            <li><RouterLink to="/how-it-works" class="footer-link">How It Works</RouterLink></li>
          </ul>
        </div>

        <div>
          <p class="section-label mb-4">Company</p>
          <ul class="space-y-3">
            <li><RouterLink to="/faq" class="footer-link">FAQ</RouterLink></li>
            <li><a href="mailto:hello@namevault.co" class="footer-link">Contact Us</a></li>
            <li><a href="#" class="footer-link">Privacy Policy</a></li>
            <li><a href="#" class="footer-link">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div class="divider my-10"></div>

      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p class="text-slate text-xs">
          © 2024 NameVault. All rights reserved.
        </p>
        <p class="text-slate text-xs flex items-center gap-2">
          <span class="availability-dot"></span>
          Secure transactions via licensed escrow
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.footer-link {
  font-size: 13px;
  color: rgba(124, 138, 150, 0.8);
  transition: color 0.2s;
  font-family: 'Manrope', sans-serif;
}
.footer-link:hover {
  color: #EAF0F6;
}
.footer-social-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(124,138,150,0.8);
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
  transition: all 0.2s;
}
.footer-social-btn:hover {
  color: #EAF0F6;
  background: rgba(255,255,255,0.08);
  border-color: rgba(255,255,255,0.12);
}
</style>
