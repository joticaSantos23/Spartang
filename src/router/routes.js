// src/router/routes.js

const routes = [
  {
    path: '/',
    component: () => import('layouts/EmptyLayout.vue'),
    children: [
      { path: '', name: 'login', component: () => import('pages/LoginPage.vue') }
    ]
  },
  {
    path: '/ejercicios',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'ejercicios', component: () => import('pages/ExercisesPage.vue') }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
