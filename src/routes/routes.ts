import { createWebHistory, createRouter } from 'vue-router'

import Inicio from '../pages/Inicio.vue'
import Administrador from '../pages/Administrador.vue'

const routes = [
    { path: '/', component: Inicio },
    { path: '/admin', component: Administrador }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router