import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

Vue.config.productionTip = false

// 导入并使用 Element UI
import Element from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css';
import '@/styles/element-variables.scss'
Vue.use(Element)

import 'normalize.css/normalize.css'

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
