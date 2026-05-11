import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const router = new Router({
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Login.vue'),
      meta: { title: '登录' }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('../views/Dashboard.vue'),
      meta: { title: '首页', requiresAuth: true }
    },
    {
      path: '/user',
      name: 'User',
      component: () => import('../views/User.vue'),
      meta: { title: '用户管理', requiresAuth: true }
    },
    {
      path: '/blog',
      name: 'Blog',
      component: () => import('../views/Blog.vue'),
      meta: { title: '帖子管理', requiresAuth: true }
    },
    {
      path: '/comment',
      name: 'Comment',
      component: () => import('../views/Comment.vue'),
      meta: { title: '评论管理', requiresAuth: true }
    },
    {
      path: '/404',
      name: '404',
      component: () => import('../views/404.vue'),
      meta: { title: '404' }
    },
    {
      path: '*',
      redirect: '/404'
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title || '系统管理'
  
  // 检查是否需要登录
  if (to.meta.requiresAuth) {
    // 检查是否已登录
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn === 'true') {
      next()
    } else {
      // 未登录，跳转到登录页面
      next({ path: '/login' })
    }
  } else {
    next()
  }
})

export default router