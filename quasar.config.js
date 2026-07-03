/* eslint-env node */
const { configure } = require('quasar/wrappers')

module.exports = configure(function () {
  return {
    boot: [],
    css: ['app.scss'],
    extras: ['roboto-font', 'material-icons'],

    build: {
      target: {
        browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'],
        node: 'node20'
      },
      vueRouterMode: 'hash'
    },

    devServer: {
      open: true
    },

    framework: {
      config: {
        brand: {
          primary: '#D4AF37',
          secondary: '#8B0000',
          accent: '#C41E3A',
          dark: '#0D0D0D',
          'dark-page': '#0D0D0D',
          positive: '#4CAF50',
          negative: '#E63946',
          info: '#31CCEC',
          warning: '#D4AF37'
        }
      },
      plugins: ['Dialog', 'Notify']
    },

    animations: [],

    build_: {},

    ssr: {
      pwa: false
    },

    pwa: {
      workboxMode: 'GenerateSW'
    },

    electron: {
      inspectPort: 5858,
      bundler: 'packager'
    }
  }
})
