import { createRouter, createWebHistory } from 'vue-router'

import Default from '../layouts/Default.vue'
import Dashboard from '../views/Dashboard.vue'
import Profile from '../views/Profile.vue'
import CreateUser from '../views/CreateUser.vue'
import Login from '../views/Login.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [

    {
      path: '/user',
      component: Default,
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: Dashboard,
        },
        {
          path: '/users/:id/profile',
          name: 'Profile',
          component: Profile,
      
        },
        {
          path: 'users/create',
          name: 'CreateUser',
          component: CreateUser,
        },
      ],
    },

    {
      path: '/',
      name: 'Login',
      component: Login,
    },
    {
          path: '/create',
          name: 'CreateUser',
          component: CreateUser,
        },

  ],
})

export default router