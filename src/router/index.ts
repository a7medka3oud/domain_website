import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../pages/Home.vue'),
      meta: { title: 'NameVault — Premium Domain Marketplace' }
    },
    {
      path: '/browse',
      name: 'Browse',
      component: () => import('../pages/Browse.vue'),
      meta: { title: 'Browse Domains — NameVault' }
    },
    {
      path: '/domain/:id',
      name: 'DomainDetail',
      component: () => import('../pages/DomainDetail.vue'),
      meta: { title: 'Domain Detail — NameVault' }
    },
    {
      path: '/collections',
      name: 'Collections',
      component: () => import('../pages/Collections.vue'),
      meta: { title: 'Collections — NameVault' }
    },
    {
      path: '/collections/:id',
      name: 'CollectionDetail',
      component: () => import('../pages/Collections.vue'),
      meta: { title: 'Collection — NameVault' }
    },
    {
      path: '/sell',
      name: 'Sell',
      component: () => import('../pages/Sell.vue'),
      meta: { title: 'Sell a Domain — NameVault' }
    },
    {
      path: '/how-it-works',
      name: 'HowItWorks',
      component: () => import('../pages/HowItWorks.vue'),
      meta: { title: 'How It Works — NameVault' }
    },
    {
      path: '/faq',
      name: 'FAQ',
      component: () => import('../pages/FAQ.vue'),
      meta: { title: 'FAQ — NameVault' }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      redirect: '/'
    }
  ]
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }
})

export default router
