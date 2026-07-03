<template>
  <q-layout view="lHh Lpr lFf" class="spartan-bg">
    <q-header elevated class="bg-spartan-black text-gold header-spartan">
      <q-toolbar>
        <!-- Icono tipo casco espartano (SVG simple) -->
        <svg width="30" height="30" viewBox="0 0 64 64" class="q-mr-sm">
          <path d="M32 4C18 4 10 14 10 26c0 9 4 14 4 20 0 4-3 6-3 10 0 2 2 4 4 4h6c2 0 3-1 3-3v-6c2 1 5 2 8 2s6-1 8-2v6c0 2 1 3 3 3h6c2 0 4-2 4-4 0-4-3-6-3-10 0-6 4-11 4-20C54 14 46 4 32 4z"
            fill="none" stroke="#D4AF37" stroke-width="2.5" />
          <path d="M32 4v56" stroke="#8B0000" stroke-width="2" />
        </svg>
        <q-toolbar-title class="font-spartan text-weight-bold">
          SPARTAN GYM
        </q-toolbar-title>
        <q-btn
          flat
          round
          icon="logout"
          class="text-gold"
          @click="cerrarSesion"
          title="Cerrar sesión"
        />
      </q-toolbar>
      <div class="header-line"></div>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function cerrarSesion () {
  router.push({ name: 'login' })
}
</script>

<style scoped>
.header-spartan {
  border-bottom: 1px solid rgba(212, 175, 55, 0.4);
}
.header-line {
  height: 3px;
  background: linear-gradient(90deg, var(--spartan-red), var(--spartan-gold), var(--spartan-red));
}
</style>
