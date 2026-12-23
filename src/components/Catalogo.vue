<script setup lang="ts">
import type { ViewCatalogo } from '@/interfaces/viewCatalogo';
import { onMounted, ref } from 'vue';


const interfaceVistaCatalogo = ref<ViewCatalogo[]>([])

async function vistaCatalogo(): Promise<void>{
    try{
        const api = await fetch('/api/categorias/vista')
        if(!api.ok){
            throw new Error('Error de Conexión');
        }

        const list: ViewCatalogo[] = await api.json();
        interfaceVistaCatalogo.value = list;
    }catch{
        console.error('Error')
    }
}

onMounted(() => {
    vistaCatalogo();
})

</script>

<template>
    
    <main class="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <!--
        CAMBIO 1: el h2 y la tabla ahora van dentro de un <section> con estilo de tarjeta
        (antes estaban sueltos dentro de <main>).
      -->
      <section class="rounded-[2rem] bg-[#eef0f2] p-6 shadow-[10px_10px_20px_#daddd8,-10px_-10px_20px_#fafaff] sm:p-8">
        <h2 class="mb-5 text-xl font-semibold text-[#1c1c1c]">Prestamos que ya han sido entregados</h2>

        <!-- CAMBIO 2: wrapper con overflow-x-auto para que la tabla haga scroll en pantallas pequeñas -->
        <div class="overflow-x-auto rounded-2xl shadow-[inset_4px_4px_8px_#daddd8,inset_-4px_-4px_8px_#fafaff]">
          <table class="w-full min-w-[780px] text-left text-sm text-[#1c1c1c]">
            <thead class="bg-[#ecebe4] text-xs uppercase tracking-wide">
              <!-- CAMBIO 3: los <th> estaban sueltos en <thead>; ahora van dentro de un <tr> -->
              <tr>
                <th class="px-5 py-4 font-semibold">Codigo</th>
                <th class="px-5 py-4 font-semibold">Herramienta</th>
                <th class="px-5 py-4 font-semibold">Categoria</th>
                <th class="px-5 py-4 font-semibold">Area de Trabajo</th>
                <th class="px-5 py-4 font-semibold">Descripcion</th>
                <th class="px-5 py-4 font-semibold">Estado Herramienta</th>
                <th class="px-5 py-4 font-semibold">Disponibilidad</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#daddd8]">
              <tr v-for="item in interfaceVistaCatalogo" :key="item.codigo" class="transition hover:bg-[#fafaff]">
                <td class="px-5 py-4 font-medium">{{ item.codigo }}</td>
                <td class="px-5 py-4">{{ item.herramienta }}</td>
                <td class="px-5 py-4">{{ item.categorias }}</td>
                <td class="px-5 py-4">{{ item.area_trabajo }}</td>
                <td class="px-5 py-4">{{ item.descripcion }}</td>
                <td class="px-5 py-4">{{ item.estado_herramienta }}</td>
                <!-- CAMBIO 4: Disponibilidad y Entregado se muestran como etiquetas (mismo dato, solo cambia el estilo) -->
                <td class="px-5 py-4">
                  <span class="rounded-full bg-[#daddd8] px-3 py-1 text-xs font-medium max-w-xs truncate">{{ item.Disponibilidad }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

</template>