<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';

const linkBase = 'block rounded-full px-6 py-2.5 text-sm font-medium transition'
const linkActivo = 'bg-[#1c1c1c] text-[#fafaff] shadow-[4px_4px_8px_#daddd8,-4px_-4px_8px_#fafaff]'
const linkInactivo = 'text-[#1c1c1c] hover:shadow-[inset_3px_3px_6px_#daddd8,inset_-3px_-3px_6px_#fafaff]'
</script>

<template>
  <!-- Paleta: #1c1c1c · #daddd8 · #ecebe4 · #eef0f2 · #fafaff -->
  <div class="min-h-screen bg-[#eef0f2]">

    <header class="px-4 pt-5 sm:px-6">
      <nav class="mx-auto max-w-6xl rounded-full bg-[#eef0f2] px-4 py-3 shadow-[8px_8px_16px_#daddd8,-8px_-8px_16px_#fafaff]">
        <ul class="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <li class="list-pag">
            <RouterLink to="/menu" :class="[linkBase, $route.path === '/menu' ? linkActivo : linkInactivo]">Home</RouterLink>
          </li>
          <li class="list-pag">
            <RouterLink to="/catalogo" :class="[linkBase, $route.path === '/catalogo' ? linkActivo : linkInactivo]">Catalogo</RouterLink>
          </li>
          <li class="list-pag">
            <RouterLink to="/prestamos" :class="[linkBase, $route.path === '/prestamos' ? linkActivo : linkInactivo]">Registrar Prestamo</RouterLink>
          </li>
          <li class="list-pag">
            <RouterLink to="/entrega" :class="[linkBase, $route.path === '/entrega' ? linkActivo : linkInactivo]">Registrar Entregas</RouterLink>
          </li>
          <li class="list-pag">
            <RouterLink to="/register-user" :class="[linkBase, $route.path === '/register-user' ? linkActivo : linkInactivo]">Registrar Usuario</RouterLink>
          </li>          
        </ul>
      </nav>
    </header>

    <main class="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <RouterView />
    </main>
  </div>
</template>