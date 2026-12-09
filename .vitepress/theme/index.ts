import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import DocSearchButton from './components/DocSearchButton.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // Search field sits at the top of the left sidebar, like the reference site.
      'sidebar-nav-before': () => h(DocSearchButton),
    })
  },
}
