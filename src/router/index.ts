import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import DashBoard from '@/views/DashBoard.vue'
import ViewCatalogo from '@/views/ViewCatalogo.vue'
import ViewPrestamos from '@/views/ViewPrestamos.vue'
import ViewEntrega from '@/views/ViewEntrega.vue'
import ViewRegisterUsuario from '@/views/ViewRegisterUsuario.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login,
    },
    {
      path: '/menu',
      name: 'menu',
      component: DashBoard
    },
    {
      path: '/catalogo',
      name: 'catalogo',
      component: ViewCatalogo,
    },
    {
      path: '/prestamos',
      name: 'prestamo',
      component: ViewPrestamos
    },
    {
      path: '/entrega',
      name: 'entrega',
      component: ViewEntrega
    },
    {
      path: '/register-user',
      name: 'register-user',
      component: ViewRegisterUsuario
    }
  ],
})

export default router
