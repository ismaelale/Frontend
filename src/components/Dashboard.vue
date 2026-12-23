<script setup lang="ts">
import type { VistaPrestamo } from '@/interfaces/vistaPrestamo';
import ViewCatalogo from '@/views/ViewCatalogo.vue';
import ViewPrestamos from '@/views/ViewPrestamos.vue';
import { onMounted, ref } from 'vue';

type vista = 'home' | 'catalogo' | 'prestamo'

const vistaActiva = ref<vista>('home')
const interfaceVista = ref<VistaPrestamo[]>([])

const cambiarVistas = (vista: vista) => {
  vistaActiva.value = vista
}

async function VistaPrestamo(): Promise<void>{ 

    try{
        
        const api = await fetch('/api/prestamos/vista');

        if(!api.ok){
            throw new Error('Error')
        };
        const data: VistaPrestamo[] = await api.json();
        interfaceVista.value = data;

    }catch(error){
        throw new Error('Error' + error)
    }
}

onMounted(() => {
    VistaPrestamo();
})

</script>

<template>
  <!-- Paleta: #1c1c1c · #daddd8 · #ecebe4 · #eef0f2 · #fafaff -->
  <div class="min-h-screen bg-[#eef0f2]">
    <header class="px-4 pt-5 sm:px-6">
      <nav class="mx-auto max-w-6xl rounded-full bg-[#eef0f2] px-4 py-3 shadow-[8px_8px_16px_#daddd8,-8px_-8px_16px_#fafaff]">
        <ul class="flex items-center justify-center gap-3 sm:gap-6">
          <li class="list-pag">
            <a
              href=""
              @click.prevent="cambiarVistas('home')"
              class="block rounded-full px-6 py-2.5 text-sm font-medium transition"
              :class="
                vistaActiva === 'home'
                  ? 'bg-[#1c1c1c] text-[#fafaff] shadow-[4px_4px_8px_#daddd8,-4px_-4px_8px_#fafaff]'
                  : 'text-[#1c1c1c] hover:shadow-[inset_3px_3px_6px_#daddd8,inset_-3px_-3px_6px_#fafaff]'
              "
            >Home</a>
          </li>
          <li class="list-pag">
            <a
              href=""
              @click.prevent="cambiarVistas('catalogo')"
              class="block rounded-full px-6 py-2.5 text-sm font-medium transition"
              :class="
                vistaActiva === 'catalogo'
                  ? 'bg-[#1c1c1c] text-[#fafaff] shadow-[4px_4px_8px_#daddd8,-4px_-4px_8px_#fafaff]'
                  : 'text-[#1c1c1c] hover:shadow-[inset_3px_3px_6px_#daddd8,inset_-3px_-3px_6px_#fafaff]'
              "
            >Catalogo</a>
          </li>
          <li class="list-pag">
            <a
              href=""
              @click.prevent="cambiarVistas('prestamo')"
              class="block rounded-full px-6 py-2.5 text-sm font-medium transition"
              :class="
                vistaActiva === 'prestamo'
                  ? 'bg-[#1c1c1c] text-[#fafaff] shadow-[4px_4px_8px_#daddd8,-4px_-4px_8px_#fafaff]'
                  : 'text-[#1c1c1c] hover:shadow-[inset_3px_3px_6px_#daddd8,inset_-3px_-3px_6px_#fafaff]'
              "
            >Realizar Prestamo</a>
          </li>
        </ul>
      </nav>
    </header>

    <main class="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <!--
        CAMBIO 1: el h2 y la tabla ahora van dentro de un <section> con estilo de tarjeta
        (antes estaban sueltos dentro de <main>).
      -->
      <section v-if="vistaActiva === 'home'" class="rounded-[2rem] bg-[#eef0f2] p-6 shadow-[10px_10px_20px_#daddd8,-10px_-10px_20px_#fafaff] sm:p-8">
        <h2 class="mb-5 text-xl font-semibold text-[#1c1c1c]">Prestamos</h2>

        <!-- CAMBIO 2: wrapper con overflow-x-auto para que la tabla haga scroll en pantallas pequeñas -->
        <div class="overflow-x-auto rounded-2xl shadow-[inset_4px_4px_8px_#daddd8,inset_-4px_-4px_8px_#fafaff]">
          <table class="w-full min-w-[780px] text-left text-sm text-[#1c1c1c]">
            <thead class="bg-[#ecebe4] text-xs uppercase tracking-wide">
              <!-- CAMBIO 3: los <th> estaban sueltos en <thead>; ahora van dentro de un <tr> -->
              <tr>
                <th class="px-5 py-4 font-semibold">Codigo</th>
                <th class="px-5 py-4 font-semibold">Herramienta</th>
                <th class="px-5 py-4 font-semibold">Nombre Usuario</th>
                <th class="px-5 py-4 font-semibold">Fecha Prestamo</th>
                <th class="px-5 py-4 font-semibold">Fecha Devolucion</th>
                <th class="px-5 py-4 font-semibold">Disponibilidad</th>
                <th class="px-5 py-4 font-semibold">Entregado</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#daddd8]">
              <tr v-for="item in interfaceVista" :key="item.codigo" class="transition hover:bg-[#fafaff]">
                <td class="px-5 py-4 font-medium">{{ item.codigo }}</td>
                <td class="px-5 py-4">{{ item.herramienta }}</td>
                <td class="px-5 py-4">{{ item.nombre }}</td>
                <td class="px-5 py-4">{{ item.FechaPrestamo }}</td>
                <td class="px-5 py-4">{{ item.FechaDevolucion }}</td>
                <!-- CAMBIO 4: Disponibilidad y Entregado se muestran como etiquetas (mismo dato, solo cambia el estilo) -->
                <td class="px-5 py-4">
                  <span class="rounded-full bg-[#daddd8] px-3 py-1 text-xs font-medium">{{ item.Disponibilidad }}</span>
                </td>
                <td class="px-5 py-4">
                  <span class="rounded-full bg-[#daddd8] px-3 py-1  text-xs font-medium max-w-xs truncate">{{ item.Entregado }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section v-else-if="vistaActiva === 'catalogo'">
        <ViewCatalogo />
      </section>
      <section v-else-if="vistaActiva === 'prestamo'">
        <ViewPrestamos />
      </section>
    </main>
  </div>
</template>