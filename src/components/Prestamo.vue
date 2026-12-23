<script setup lang="ts">
import type { Usuario } from '@/interfaces/usuario';
import type { ViewCatalogo } from '@/interfaces/viewCatalogo';
import { onMounted, ref } from 'vue';

//CATALOGO
const interfaceVistaCatalogo = ref<ViewCatalogo[]>([])
const herramientaNumero = ref<number | ''>('')

//USUARIOS
const interUsuarios = ref<Usuario[]>([])
const usNumber = ref<number | ''>('')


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

//VER USUARIOS
async function usuarios(): Promise<void>{
  try{
    const apiUsuarios = await fetch('/api/usuarios/vista')
    if(!apiUsuarios.ok){
      console.error('Error')
    }
    const data: Usuario[] = await apiUsuarios.json();
    interUsuarios.value = data;

  }catch(error){
    console.error(error)
  }
}

//PRESTAMO INGRESO
const fecha_prestamo = ref('')
const fecha_devolucion = ref('')
const enviado = ref(false)
const mensaje = ref('')
const mensajeError = ref('')

async function ingresoPrestamo(): Promise<void>{

  mensaje.value = '';
  mensajeError.value = '';

  try{
    enviado.value = true;

    const apiPrestamo = await fetch('/api/prestamos/agg/', {
      method: 'POST',
      headers: {
        'Content-Type' : 'application/json'
      },
      body: JSON.stringify({
        fecha_prestamo: fecha_prestamo.value,
        herramienta: {
          codigo: herramientaNumero.value
        },
        usuario: {
          codigo: usNumber.value
        },
        fecha_devolucion: fecha_devolucion.value
      })
    });

    if(!apiPrestamo.ok){
      const errorData = await apiPrestamo.json().catch(() => ({}))
      const mensajeBackend = Array.isArray(errorData.message)
      ? errorData.message[0] : errorData.message;
      throw new Error(mensajeBackend || 'Error en registro')

    }

    await apiPrestamo.json();
    mensaje.value = 'Exitoso, prestamo'
  }catch(error: any){
    mensajeError.value = error.message || 'Problema'
  }finally{
    enviado.value = false;
  }
  

}

onMounted(() => {
    vistaCatalogo();
    usuarios();
})

</script>

<template>
  <!-- Paleta: #1c1c1c · #daddd8 · #ecebe4 · #eef0f2 · #fafaff -->
  <!-- CAMBIO 1: envolví h1 + main en un <div> con estilo de tarjeta (antes eran dos raíces sueltas) -->
  <div class="mx-auto w-full max-w-4xl rounded-[2rem] bg-[#eef0f2] p-6 shadow-[10px_10px_20px_#daddd8,-10px_-10px_20px_#fafaff] sm:p-8">
    <h1 class="text-2xl font-semibold tracking-tight text-[#1c1c1c]">Prestamos</h1>

    <main class="mt-6">
      <!-- CAMBIO 2: los 3 campos se acomodan en una grilla (1 columna en móvil, 3 en pantallas medianas) -->
      <section class="grid grid-cols-1 gap-6 md:grid-cols-3">

        <!-- FECHA DEL PRESTAMO -->
        <div class="flex flex-col gap-2">
          <label for="fecha_prestamo" class="px-2 text-sm font-medium text-[#1c1c1c]">Fecha Prestamo</label>
          <!-- CAMBIO 3: agregué id="fecha_prestamo" para que el label (for) quede asociado al input -->
          <input v-model="fecha_prestamo"
            id="fecha_prestamo"
            type="date"
            class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition [color-scheme:light] focus:ring-2 focus:ring-[#1c1c1c]/20"
          >
        </div>

        <!-- HERRAMIENTAS -->
        <div class="flex flex-col gap-2">
          <!-- CAMBIO 4: el label apuntaba a "herramienta_codigo", pero el select tiene id="herra"; ahora coinciden (el id del select no se tocó) -->
          <label for="herra" class="px-2 text-sm font-medium text-[#1c1c1c]">Herramienta</label>
          <div class="relative">
            <select v-model="herramientaNumero"
              name="herramientas"
              id="herra"
              class="w-full appearance-none rounded-full bg-[#eef0f2] px-5 py-3.5 pr-12 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
            >
              <option value=""  disabled selected>Seleccione una opcion...</option>
              <option v-for="item in interfaceVistaCatalogo" :key="item.codigo" :value="item.codigo">{{ item.herramienta }}</option>
            </select>
            <!-- CAMBIO 5: flecha decorativa propia (el select nativo usa appearance-none); no recibe clics -->
            <svg class="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1c1c1c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        <!-- FECHA DEVOLUCION -->
        <div class="flex flex-col gap-2">
          <label for="fechaDevolucion" class="px-2 text-sm font-medium text-[#1c1c1c]">Fecha Devolución</label>
          <!-- CAMBIO 3: id="fechaDevolucion" para asociarlo con su label -->
          <input v-model="fecha_devolucion"
            id="fechaDevolucion"
            type="date"
            class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition [color-scheme:light] focus:ring-2 focus:ring-[#1c1c1c]/20"
          >
        </div>

        <!-- USUARIOS, INPUT -->
        <!-- CAMBIO 6: este bloque no tenía estilos; le puse el mismo diseño de los demás campos -->
        <div class="flex flex-col gap-2">
          <!-- CAMBIO 7: el select tenía id="herra" repetido (los id deben ser únicos) y el label tenía for=""; ahora usan id="usuario" -->
          <label for="usuario" class="px-2 text-sm font-medium text-[#1c1c1c]">Usuario</label>
          <div class="relative">
            <select v-model="usNumber"
              name="herramientas"
              id="usuario"
              class="w-full appearance-none rounded-full bg-[#eef0f2] px-5 py-3.5 pr-12 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
            >
              <option value=""  disabled selected>Seleccione una opcion...</option>
              <option v-for="item in interUsuarios" :key="item.codigo" :value="item.codigo">{{ item.nombre }}</option>
            </select>
            <!-- CAMBIO 5: flecha decorativa propia (el select nativo usa appearance-none); no recibe clics -->
            <svg class="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1c1c1c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        <!-- BOTÓN -->
        <!-- CAMBIO 8: el botón no tenía estilos; ahora va alineado con el campo Usuario, a la derecha en pantallas medianas y ancho completo en móvil -->
        <div class="flex items-end md:col-span-2 md:justify-end">
          <button @click="ingresoPrestamo"
            class="w-full rounded-full bg-[#1c1c1c] px-10 py-3.5 text-sm font-medium text-[#fafaff] shadow-[6px_6px_12px_#daddd8,-6px_-6px_12px_#fafaff] transition hover:bg-black active:scale-[0.98] md:w-auto"
          >
            {{ enviado ? 'Guardando...' : 'Ingrese Prestamo' }}
          </button>
        </div>
        <p v-if="mensaje">{{ mensaje }}</p>
        <p v-if="mensajeError">{{ mensajeError }}</p>
      </section>
    </main>
  </div>
</template>