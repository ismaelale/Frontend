<script setup lang="ts">
import router from '@/router';
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const mostrarMensaje = ref(false);
const mensaje = ref('')
const usuario = ref('')
const contraseña = ref('')
const cargando = ref(false);

async function login(): Promise<void>{
  mensaje.value = '';
  mostrarMensaje.value = true;
  cargando.value = true;
  try{
    const api = await fetch('/api/usuarios/login', {
      method: 'POST',
      headers: {'Content-Type' : 'application/json'},
      body: JSON.stringify({
        usuario: usuario.value,
        contraseña: contraseña.value,
      })
    })
    if(!api.ok){
      const errorData = await api.json().catch(() => ({}));
      const mesajeBac = Array.isArray(errorData.message) ? errorData.message[0] : errorData.message;
      usuario.value = '';
      contraseña.value = '';
      throw new Error(mesajeBac || 'error');
    }

    const data = await api.json();
    localStorage.setItem('usuario', JSON.stringify(data.usuario || data));

    
    mensaje.value = 'Bienvenido';
    router.push('/menu')
  }catch(error: any){
    mensaje.value = error.message || 'Problemas';
  }finally{
    cargando.value = false;
  }

}


</script>

<template>
  <!-- Paleta: #1c1c1c · #daddd8 · #ecebe4 · #eef0f2 · #fafaff -->
  <div class="fixed inset-0 flex items-center justify-center overflow-auto bg-[#eef0f2] p-4">
    <form @submit.prevent="login"
      action=""
      class="flex w-full max-w-md flex-col gap-6 rounded-[2rem] bg-[#eef0f2] px-10 py-12 shadow-[12px_12px_24px_#daddd8,-12px_-12px_24px_#fafaff]"
    >
      <h1 class="text-center text-3xl font-semibold tracking-tight text-[#1c1c1c]">Login</h1>

      <div class="flex flex-col gap-2">
        <label for="usuario" class="px-2 text-sm font-medium text-[#1c1c1c]">Usuario</label>
        <input v-model="usuario"
          id="usuario"
          type="text"
          placeholder="Ingrese su usuario"
          class="w-full rounded-full bg-[#eef0f2] px-6 py-4 text-sm text-[#1c1c1c] placeholder-[#1c1c1c]/40 outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
        />
      </div>

      <div class="flex flex-col gap-2">
        <label for="password" class="px-2 text-sm font-medium text-[#1c1c1c]">Contraseña</label>
        <input v-model="contraseña"
          id="password"
          type="password"
          placeholder="Ingrese su Contraseña"
          class="w-full rounded-full bg-[#eef0f2] px-6 py-4 text-sm text-[#1c1c1c] placeholder-[#1c1c1c]/40 outline-none shadow-[inset_5px_5px_10px_#daddd8,inset_-5px_-5px_10px_#fafaff] transition focus:ring-2 focus:ring-[#1c1c1c]/20"
        />
      </div>

        <button type="submit" :disabled="cargando"
          class="w-full rounded-full bg-[#1c1c1c] py-4 text-base font-medium text-[#fafaff] shadow-[6px_6px_12px_#daddd8,-6px_-6px_12px_#fafaff] transition hover:bg-black active:scale-[0.99]"
        >
          {{ cargando ? 'Ingresando...' : 'Ingresar' }}
        </button>

        <div
        v-if="mostrarMensaje && mensaje"
        class="rounded-2xl bg-[#daddd8] px-4 py-3 text-center text-sm font-medium text-[#1c1c1c]"
      >
        {{ mensaje }}
      </div>
    </form>
  </div>
</template>
