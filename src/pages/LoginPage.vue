<template>
  <q-page class="flex flex-center">
    <q-card class="login-card q-pa-lg bg-spartan-panel spartan-border-thick">
      <q-card-section class="text-center q-pb-none">
        <!-- Casco espartano -->
        <svg width="64" height="64" viewBox="0 0 64 64" class="q-mb-sm">
          <path d="M32 4C18 4 10 14 10 26c0 9 4 14 4 20 0 4-3 6-3 10 0 2 2 4 4 4h6c2 0 3-1 3-3v-6c2 1 5 2 8 2s6-1 8-2v6c0 2 1 3 3 3h6c2 0 4-2 4-4 0-4-3-6-3-10 0-6 4-11 4-20C54 14 46 4 32 4z"
            fill="none" stroke="#D4AF37" stroke-width="2.5" />
          <path d="M32 4v56" stroke="#C41E3A" stroke-width="2" />
        </svg>
        <div class="text-h4 font-spartan text-gold">SPARTAN GYM</div>
        <div class="text-subtitle2 text-spartan-red text-weight-bold q-mt-xs">
          ESTA ES SU FORJA
        </div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="iniciarSesion" class="q-gutter-md">
          <q-input
            v-model="usuario"
            label="Usuario"
            dark
            filled
            color="amber"
            label-color="grey-5"
            lazy-rules
            :rules="[val => !!val || 'El usuario es obligatorio']"
          >
            <template v-slot:prepend>
              <q-icon name="person" color="amber" />
            </template>
          </q-input>

          <q-input
            v-model="password"
            label="Contraseña"
            dark
            filled
            color="amber"
            label-color="grey-5"
            :type="mostrarPassword ? 'text' : 'password'"
            lazy-rules
            :rules="[val => !!val || 'La contraseña es obligatoria']"
          >
            <template v-slot:prepend>
              <q-icon name="lock" color="amber" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="mostrarPassword ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                color="amber"
                @click="mostrarPassword = !mostrarPassword"
              />
            </template>
          </q-input>

          <div v-if="error" class="text-spartan-red text-caption text-weight-bold">
            {{ error }}
          </div>

          <q-btn
            label="ENTRAR AL COMBATE"
            type="submit"
            class="full-width btn-spartan font-spartan text-weight-bold"
            unelevated
            :loading="cargando"
          />
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const usuario = ref('')
const password = ref('')
const mostrarPassword = ref(false)
const cargando = ref(false)
const error = ref('')

function iniciarSesion () {
  error.value = ''

  if (!usuario.value || !password.value) {
    error.value = 'Completa usuario y contraseña.'
    return
  }

  cargando.value = true

  // Aquí iría la validación real contra un backend / API.
  setTimeout(() => {
    cargando.value = false
    router.push({ name: 'ejercicios' })
  }, 600)
}
</script>

<style scoped>
.login-card {
  width: 100%;
  max-width: 400px;
  box-shadow: 0 0 40px rgba(212, 175, 55, 0.15);
}

.btn-spartan {
  background: linear-gradient(90deg, var(--spartan-red) 0%, var(--spartan-red-bright) 100%);
  color: #fff;
  letter-spacing: 1px;
  padding: 10px 0;
  border: 1px solid var(--spartan-gold);
}
.btn-spartan:hover {
  background: linear-gradient(90deg, var(--spartan-red-bright) 0%, var(--spartan-red) 100%);
}
</style>
