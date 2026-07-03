<template>
  <q-page class="q-pa-md">
    <div class="text-h5 font-spartan text-gold q-mb-xs">ELIGE TU BATALLA</div>
    <div class="text-caption text-grey-5 q-mb-md">Selecciona el grupo muscular a destruir hoy</div>

    <!-- 4 secciones: Pecho, Espalda, Pierna, Brazo -->
    <div class="row q-col-gutter-md">
      <div
        v-for="seccion in secciones"
        :key="seccion.id"
        class="col-6 col-md-3"
      >
        <q-card
          class="seccion-card cursor-pointer bg-spartan-panel"
          :class="{ 'seccion-activa': seccionActiva === seccion.id }"
          @click="seleccionarSeccion(seccion.id)"
        >
          <q-card-section class="text-center q-py-lg">
            <q-icon :name="seccion.icono" size="42px" class="text-spartan-red" />
            <div class="text-subtitle1 font-spartan text-gold q-mt-sm text-weight-bold">
              {{ seccion.titulo.toUpperCase() }}
            </div>
          </q-card-section>
          <div class="seccion-linea"></div>
        </q-card>
      </div>
    </div>

    <!-- Detalle de la sección seleccionada -->
    <div v-if="seccionSeleccionada" class="q-mt-lg">
      <div class="text-h6 font-spartan text-spartan-red q-mb-md">
        {{ seccionSeleccionada.titulo.toUpperCase() }} · RUTINA DE GUERRA
      </div>

      <div class="row q-col-gutter-md">
        <div
          v-for="(ej, idx) in seccionSeleccionada.ejercicios"
          :key="idx"
          class="col-12 col-md-6"
        >
          <q-card bordered class="bg-spartan-panel spartan-border ejercicio-card">
            <q-video
              :ratio="16 / 9"
              :src="`https://www.youtube.com/embed/${ej.video}`"
            />
            <q-card-section>
              <div class="text-subtitle1 text-gold text-weight-bold font-spartan">
                {{ ej.nombre }}
              </div>
              <div class="text-caption text-spartan-red text-weight-bold q-mb-xs">
                <q-icon name="whatshot" size="16px" /> {{ ej.series }}
              </div>
              <div class="text-body2 text-grey-4">{{ ej.descripcion }}</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { exerciseSections } from 'src/data/exercises.js'

const secciones = exerciseSections
const seccionActiva = ref(null)

const seccionSeleccionada = computed(() =>
  secciones.find(s => s.id === seccionActiva.value) || null
)

function seleccionarSeccion (id) {
  seccionActiva.value = seccionActiva.value === id ? null : id
}
</script>

<style scoped>
.seccion-card {
  border: 1px solid rgba(212, 175, 55, 0.25);
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
  overflow: hidden;
}
.seccion-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(196, 30, 58, 0.35);
  border-color: var(--spartan-gold);
}
.seccion-activa {
  border-color: var(--spartan-gold);
  box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.5);
}
.seccion-linea {
  height: 4px;
  background: linear-gradient(90deg, var(--spartan-red), var(--spartan-gold));
}
.ejercicio-card:hover {
  border-color: var(--spartan-gold);
}
</style>
