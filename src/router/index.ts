import { createRouter, createWebHistory } from 'vue-router'

// استدعاء الكومبوننتس (هتعملهم كمان شوية)
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  // history: ده عشان الـ URLs تبقى نظيفة (بدون #)
  history: createWebHistory(import.meta.env.BASE_URL),
  
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    },
    {
      path: '/user/:id', // النقطتين دول معناهم إن ده متغير
      name: 'user-details',
      component: () => import('../views/user/UserDetail.vue') // Lazy Loading (احترافية)
    },
    {
      path: '/login', // صفحة جديدة للتجربة
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      // هنا السر! 🔑
      meta: { layout: 'BlankLayout' }
    },
  ]
})

export default router