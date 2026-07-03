// src/data/exercises.js
// Datos de ejercicios agrupados por sección del cuerpo.
// Reemplaza los "video" por el ID de YouTube que prefieras (solo el ID, no la URL completa).

export const exerciseSections = [
  {
    id: 'pecho',
    titulo: 'Pecho',
    icono: 'shield',
    color: 'red-6',
    ejercicios: [
      {
        nombre: 'Press de banca plano',
        series: '4 series x 10 repeticiones',
        video: 'rT7DgCr-3pg',
        descripcion: 'Ejercicio base para el desarrollo del pectoral mayor, usando barra en banco plano.'
      },
      {
        nombre: 'Press inclinado con mancuernas',
        series: '3 series x 12 repeticiones',
        video: '8iPEnn-ltC8',
        descripcion: 'Trabaja la parte superior del pecho, mejora fuerza y estabilidad de hombros.'
      },
      {
        nombre: 'Aperturas con mancuernas',
        series: '3 series x 15 repeticiones',
        video: 'eozdVDA78K0',
        descripcion: 'Ejercicio de aislamiento que estira y contrae el pecho, mejora la definición.'
      },
      {
        nombre: 'Fondos en paralelas',
        series: '3 series x 10 repeticiones',
        video: '2z8JmcrW-As',
        descripcion: 'Ejercicio con peso corporal que involucra pecho, tríceps y hombros.'
      }
    ]
  },
  {
    id: 'espalda',
    titulo: 'Espalda',
    icono: 'sports_martial_arts',
    color: 'blue-6',
    ejercicios: [
      {
        nombre: 'Dominadas',
        series: '4 series x 8 repeticiones',
        video: 'eGo4IYlbE5g',
        descripcion: 'Ejercicio compuesto que desarrolla dorsales, bíceps y fuerza de agarre.'
      },
      {
        nombre: 'Remo con barra',
        series: '4 series x 10 repeticiones',
        video: 'kBWAon7ItDw',
        descripcion: 'Fortalece la espalda media y mejora la postura general.'
      },
      {
        nombre: 'Jalón al pecho',
        series: '3 series x 12 repeticiones',
        video: 'CAwf7n6Luuc',
        descripcion: 'Alternativa a las dominadas, ideal para principiantes que buscan ganar fuerza.'
      },
      {
        nombre: 'Peso muerto',
        series: '4 series x 8 repeticiones',
        video: 'op9kVnSso6Q',
        descripcion: 'Ejercicio funcional que trabaja espalda baja, glúteos e isquiotibiales.'
      }
    ]
  },
  {
    id: 'pierna',
    titulo: 'Pierna',
    icono: 'bolt',
    color: 'green-6',
    ejercicios: [
      {
        nombre: 'Sentadilla con barra',
        series: '4 series x 10 repeticiones',
        video: 'Dy28eq2PjcM',
        descripcion: 'Ejercicio rey para piernas, trabaja cuádriceps, glúteos e isquiotibiales.'
      },
      {
        nombre: 'Prensa de piernas',
        series: '4 series x 12 repeticiones',
        video: 'IZxyjW7MPJQ',
        descripcion: 'Permite trabajar con cargas altas de forma segura y controlada.'
      },
      {
        nombre: 'Zancadas',
        series: '3 series x 12 repeticiones por pierna',
        video: 'QOVaHwm-Q6U',
        descripcion: 'Mejora el equilibrio y trabaja cuádriceps y glúteos de forma unilateral.'
      },
      {
        nombre: 'Curl femoral',
        series: '3 series x 15 repeticiones',
        video: '1Tq3QdYUuHs',
        descripcion: 'Ejercicio de aislamiento enfocado en los isquiotibiales.'
      }
    ]
  },
  {
    id: 'brazo',
    titulo: 'Brazo',
    icono: 'whatshot',
    color: 'orange-6',
    ejercicios: [
      {
        nombre: 'Curl de bíceps con barra',
        series: '4 series x 12 repeticiones',
        video: 'kwG2ipFRgfo',
        descripcion: 'Ejercicio clásico para el desarrollo del bíceps braquial.'
      },
      {
        nombre: 'Press francés',
        series: '3 series x 12 repeticiones',
        video: 'nRiJVZDpdL0',
        descripcion: 'Trabaja el tríceps de forma aislada, mejora la definición del brazo.'
      },
      {
        nombre: 'Curl martillo',
        series: '3 series x 12 repeticiones',
        video: 'zC3nLlEvin4',
        descripcion: 'Variante del curl que también involucra el antebrazo.'
      },
      {
        nombre: 'Fondos de tríceps en banco',
        series: '3 series x 15 repeticiones',
        video: '0326dy_-CzM',
        descripcion: 'Ejercicio con peso corporal ideal para entrenar en casa o gimnasio.'
      }
    ]
  }
]
