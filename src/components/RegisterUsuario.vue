<script setup lang="ts">
import type { AreaTrabajo } from '@/interfaces/area';
import type { Roles } from '@/interfaces/roles';
import { onMounted, ref } from 'vue';


const nombre = ref('');
const usuario = ref('');
const contra = ref('')
const rol = ref<number | ''>('')
const area = ref<number | ''>('')
const mensajeError = ref('')
const enviando = ref(false)
const mensaje = ref('')
const listaRol = ref<Roles[]>([])
const listaArea = ref<AreaTrabajo[]>([])


async function areaTrabjo(): Promise<void> {
    const api = await fetch('/api/area-trabajo');
    if(!api.ok){
        console.error('Error');
    }
    const data: AreaTrabajo[] = await api.json();
    listaArea.value = data;
}

async function roles(): Promise<void> {
    try{

        const api = await fetch('/api/roles');
        if(!api.ok){
            throw new Error('Error');
        }
        const data: Roles[] = await api.json();
        listaRol.value = data;
    }catch(error){
        console.log(error)
    }
}

const apiRegistro = async () => {
  mensajeError.value = '';
  mensaje.value = '';

  // 2. Validar que no vayan campos vacíos antes de llamar a la API
  if (!nombre.value.trim() || !usuario.value.trim() || !contra.value || rol.value === '' || area.value === '') {
    mensajeError.value = 'Por favor complete todos los campos y seleccione rol y área.';
    return;
  }

  enviando.value = true;

  try {
    const api = await fetch('/api/usuarios/add-user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nombre: nombre.value.trim(),
        usuario: usuario.value.trim(),
        contra: contra.value,
        rol: { codigo: rol.value },
        area: { codigo: area.value },
      }),
    });

    if (!api.ok) {
      // Leer el mensaje real que devuelve NestJS (ej. ConflictException si el usuario ya existe)
      const errorData = await api.json().catch(() => null);
      throw new Error(errorData?.message || 'Error al registrar el usuario');
    }

    await api.json();
    mensaje.value = 'Usuario Registrado correctamente';

    // 3. Limpiar formulario tras éxito
    nombre.value = '';
    usuario.value = '';
    contra.value = '';
    rol.value = '';
    area.value = '';
  } catch (error: any) {
    mensajeError.value = Array.isArray(error.message) ? error.message.join(', ') : error.message;
  } finally {
    enviando.value = false;
  }

}

onMounted(() => {
    roles(), areaTrabjo();
})

</script>
<template>
  <!-- Paleta: #1c1c1c · #daddd8 · #ecebe4 · #eef0f2 · #fafaff -->
  <!-- CAMBIO 1: envolví todo en un <div> con estilo de tarjeta (antes eran varias raíces sueltas) -->
  <div class="mx-auto w-full max-w-4xl rounded-[2rem] bg-[#eef0f2] p-6 shadow-[10px_10px_20px_#daddd8,-10px_-10px_20px_#fafaff] sm:p-8">
    <h1 class="text-2xl font-semibold tracking-tight text-[#1c1c1c]">REGISTER USUARIO</h1>

    <!-- CAMBIO 2: los campos y el botón se acomodan en una grilla (1 columna en móvil, 2 en pantallas medianas) -->
    <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

      <div class="flex flex-col gap-2">
        <!-- CAMBIO 3: agregué id en cada campo y su for en el label (antes todos tenían for="" e id="" vacíos) -->
        <label for="nombre_personal" class="px-2 text-sm font-medium text-[#1c1c1c]">Nombre Personal</label>
        <input
          id="nombre_personal"
          v-model="nombre"
          type="text"
          placeholder="Nombre de la persona"
          class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] placeholder-[#1c1c1c]/40 outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
        >
      </div>

      <div class="flex flex-col gap-2">
        <label for="usuario" class="px-2 text-sm font-medium text-[#1c1c1c]">Usuario</label>
        <input
          id="usuario"
          v-model="usuario"
          type="text"
          placeholder="Usuario"
          class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] placeholder-[#1c1c1c]/40 outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
        >
      </div>

      <div class="flex flex-col gap-2">
        <label for="contrasena" class="px-2 text-sm font-medium text-[#1c1c1c]">Contraseña</label>
        <input
          id="contrasena"
          v-model="contra"
          type="password"
          placeholder="Ingrese Contraseña"
          class="w-full rounded-full bg-[#eef0f2] px-5 py-3.5 text-sm text-[#1c1c1c] placeholder-[#1c1c1c]/40 outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
        >
      </div>

      <div class="flex flex-col gap-2">
        <label for="rol" class="px-2 text-sm font-medium text-[#1c1c1c]">Rol</label>
        <!-- CAMBIO 4: los select usan appearance-none con una flecha decorativa propia, para que sigan la paleta -->
        <div class="relative">
          <select
            id="rol"
            v-model="rol"
            name=""
            class="w-full appearance-none rounded-full bg-[#eef0f2] px-5 py-3.5 pr-12 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
          >
            <option value="" disabled selected>Seleccione una opcion...</option>
            <option v-for="item in listaRol" :key="item.codigo" :value="item.codigo">{{item.rol}}</option>
          </select>
          <svg class="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1c1c1c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <label for="area_trabajo" class="px-2 text-sm font-medium text-[#1c1c1c]">Area de Trabajo</label>
        <div class="relative">
          <select
            id="area_trabajo"
            v-model="area"
            name=""
            class="w-full appearance-none rounded-full bg-[#eef0f2] px-5 py-3.5 pr-12 text-sm text-[#1c1c1c] outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
          >
            <option value="" disabled selected>Seleccione una opcion...</option>
            <option v-for="item in listaArea" :key="item.codigo" :value="item.codigo">{{ item.area_trabajo }}</option>
          </select>
          <svg class="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1c1c1c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>

      <!-- CAMBIO 5: el botón va alineado con el último campo, ancho completo en móvil y a la derecha en pantallas medianas -->
      <div class="flex items-end md:justify-end">
        <button
          @click="apiRegistro"
          class="w-full rounded-full bg-[#1c1c1c] px-10 py-3.5 text-sm font-medium text-[#fafaff] shadow-[6px_6px_12px_#daddd8,-6px_-6px_12px_#fafaff] transition hover:bg-black active:scale-[0.98] md:w-auto"
        >{{ enviando ? 'Guardando...' : 'Ingresar Usuario' }}</button>
      </div>
    </div>

    <!-- CAMBIO 6: los mensajes se muestran como avisos dentro de la paleta: claro para el mensaje y oscuro para el error -->
    <p
      v-if="mensaje"
      class="mt-6 rounded-2xl bg-[#ecebe4] px-5 py-3 text-sm font-medium text-[#1c1c1c] shadow-[inset_3px_3px_6px_#daddd8,inset_-3px_-3px_6px_#fafaff]"
    >{{ mensaje }}</p>
    <p
      v-if="mensajeError"
      class="mt-6 rounded-2xl bg-[#1c1c1c] px-5 py-3 text-sm font-medium text-[#fafaff]"
    >{{ mensajeError }}</p>
  </div>
</template>