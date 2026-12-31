<script setup lang="ts">
import type { VistaPrestamo } from '@/interfaces/vistaPrestamo';
import { onMounted, ref } from 'vue';

const interfaceVista = ref<VistaPrestamo[]>([])
const codigoPrestamo = ref<number | ''>('')
const fechaEntrega = ref('')
const entregadoo = ref(true)
const mensajeError = ref('')
const mensajeExitoso = ref('')
const enviado = ref(false)
const cargando = ref(false)

const descargarPdf = async () => {
  try {
    cargando.value = true;

    const api = await fetch('/api/reports/reporte-prestamo');

    if (!api.ok) {
      throw new Error('Error de conexión al generar el PDF');
    }

    const blob = await api.blob();

    // Crear enlace temporal y disparar la descarga
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'reporte-prestamos.pdf';
    document.body.appendChild(link);
    link.click();

    // Limpiar recursos
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error(error);
  } finally {
    cargando.value = false;
  }
};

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

async function seleccionarFila(fila: VistaPrestamo) {
    codigoPrestamo.value = fila.codigo
}

async function ingresoEntrega(): Promise<void> {
    
    mensajeError.value = '';
    mensajeExitoso.value = '';

    try{
        enviado.value = true;

        const api = await fetch('/api/prestamos/agg/entrega/', {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
                prestamo: {
                    codigo: codigoPrestamo.value
                },
                fecha_entrega: fechaEntrega.value,
                entregado: entregadoo.value
            })
        });

        if(!api.ok){
            mensajeError.value = 'Error de Proceso';
            const erroData = await api.json().catch(() => ({}));
            const mensajeBac = Array.isArray(erroData.message) ? erroData.message[0] : erroData.message;
            throw new Error(mensajeBac || 'Error')
        }

        await api.json();
        await VistaPrestamo();
        mensajeExitoso.value = 'Registro de Entrega Exitoso';
    }catch(error: any){
        mensajeError.value = error.message || 'Problemans'
    }finally{
        enviado.value = false;
    }

}

onMounted(() => {
    VistaPrestamo();
})

</script>

<template>
  <!-- Paleta: #1c1c1c · #daddd8 · #ecebe4 · #eef0f2 · #fafaff -->
  <!-- CAMBIO 6: agregué un <div> raíz con espacio vertical para apilar la tarjeta del formulario y la tarjeta de la tabla -->
  <div class="mx-auto w-full max-w-6xl space-y-6">

    <!-- ================= FORMULARIO DE ENTREGA ================= -->
    <!-- CAMBIO 1: envolví h1 + main en un <div> con estilo de tarjeta (antes eran dos raíces sueltas) -->
    <div class="mx-auto w-full max-w-4xl rounded-[2rem] bg-[#eef0f2] p-6 shadow-[10px_10px_20px_#daddd8,-10px_-10px_20px_#fafaff] sm:p-8">
      <h1 class="text-2xl font-semibold tracking-tight text-[#1c1c1c]">Entrega</h1>

      <main class="mt-6">
        <!-- CAMBIO 2: los campos y el botón se acomodan en una grilla (1 columna en móvil, 3 en pantallas medianas) -->
        <section class="grid grid-cols-1 gap-6 md:grid-cols-3">

          <!-- CODIGO DEL PRESTAMO -->
          <div class="flex flex-col gap-2">
            <!-- CAMBIO 3: agregué id y for para que el label quede asociado al input (antes for="" estaba vacío) -->
            <label for="codigo_prestamo" class="px-2 text-sm font-medium text-[#1c1c1c]">Codigo del Prestamo</label>
            <!-- CAMBIO 4: ocultué las flechitas del input numérico, solo es estilo -->
            <input
                v-model="codigoPrestamo"
                id="codigo_prestamo"
                type="number"
                class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition [appearance:textfield] focus:ring-2 focus:ring-[#1c1c1c]/20 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            >
          </div>

          <!-- FECHA DE ENTREGA -->
          <div class="flex flex-col gap-2">
            <label for="fecha_entrega" class="px-2 text-sm font-medium text-[#1c1c1c]">Fecha de Entrega</label>
            <input v-model="fechaEntrega"
              id="fecha_entrega"
              type="date"
              class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition [color-scheme:light] focus:ring-2 focus:ring-[#1c1c1c]/20"
            >
          </div>

          <!-- BOTÓN -->
          <!-- CAMBIO 5: el botón va alineado con los campos, ancho completo en móvil y a la derecha en pantallas medianas -->
          <div class="flex items-end md:justify-end">
            <button @click="ingresoEntrega"
              class="w-full rounded-full bg-[#1c1c1c] px-10 py-3.5 text-sm font-medium text-[#fafaff] shadow-[6px_6px_12px_#daddd8,-6px_-6px_12px_#fafaff] transition hover:bg-black active:scale-[0.98] md:w-auto"
            >
              {{ enviado ? 'Guardando...' : 'Ingrese Prestamo' }}
            </button>
          </div>
          <div>
            <p v-if="mensajeExitoso">{{ mensajeExitoso }}</p>
            <p v-if="mensajeError">{{ mensajeError }}</p>
            </div>
        </section>
      </main>
    </div>

    <!-- ================= TABLA DE PRESTAMOS ================= -->
    <!--
      CAMBIO 7: quité el v-if="vistaActiva === 'home'" de esta sección. Ese v-if venía de la vista del menú;
      aquí no existe vistaActiva y la tabla nunca se mostraría. Si en esta vista sí tienes esa variable, vuelve a ponerlo.
    -->
    <section>
      <div>
        <button
        @click="descargarPdf"
        :disabled="cargando"
        class="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#1c1c1c] px-8 py-3.5 text-sm font-medium text-[#fafaff] shadow-[6px_6px_12px_#daddd8,-6px_-6px_12px_#fafaff] transition hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#1c1c1c] disabled:active:scale-100 sm:w-auto"
      >
        <!-- CAMBIO 3: ícono de descarga decorativo -->
        <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4H3v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
        {{ cargando ? 'Generando Reporte' : 'Descargar Reporte de Prestamos' }}
      </button>
      </div>
    </section>
    <section class="rounded-[2rem] bg-[#eef0f2] p-6 shadow-[10px_10px_20px_#daddd8,-10px_-10px_20px_#fafaff] sm:p-8">
      <h2 class="mb-5 text-xl font-semibold text-[#1c1c1c]">Prestamos</h2>

      <div class="overflow-x-auto rounded-2xl shadow-[inset_4px_4px_8px_#daddd8,inset_-4px_-4px_8px_#fafaff]">
        <table class="w-full min-w-[780px] text-left text-sm text-[#1c1c1c]">
          <thead class="bg-[#ecebe4] text-xs uppercase tracking-wide">
            <tr>
              <th class="px-5 py-4 font-semibold">Codigo</th>
              <th class="px-5 py-4 font-semibold">Herramienta</th>
              <th class="px-5 py-4 font-semibold">Nombre Usuario</th>
              <th class="px-5 py-4 font-semibold">Fecha Prestamo</th>
              <th class="px-5 py-4 font-semibold">Fecha Devolucion</th>
              <th class="px-5 py-4 font-semibold">Entregado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#daddd8]">
            <tr @click="seleccionarFila(item)" v-for="item in interfaceVista" :key="item.codigo" class="transition hover:bg-[#fafaff]">
              <td class="filas px-5 py-4 font-medium">{{ item.codigo }}</td>
              <td class="filas px-5 py-4">{{ item.herramienta }}</td>
              <td class="filas px-5 py-4">{{ item.nombre }}</td>
              <td class="filas px-5 py-4">{{ item.FechaPrestamo }}</td>
              <td class="filas px-5 py-4">{{ item.FechaDevolucion }}</td>
             
              <td class="px-5 py-4">
                <span class="inline-block max-w-xs truncate rounded-full bg-[#daddd8] px-3 py-1 text-xs font-medium">{{ item.Entregado }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>