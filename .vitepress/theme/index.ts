import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import DocSearchButton from './components/DocSearchButton.vue'
import BlogList from './components/BlogList.vue'
import BlogCta from './components/BlogCta.vue'
import DataApiDebug from './components/DataApiDebug.vue'
import ConsoleButton from './components/ConsoleButton.vue'
import { setupInlineCopy } from './inline-copy'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // Search field sits at the top of the left sidebar, like the reference site.
      'sidebar-nav-before': () => h(DocSearchButton),
      // Sign-up prompt under blog articles; renders nothing on other pages.
      'doc-after': () => [h(BlogList), h(BlogCta)],
      // Online debug button (top right of the title) and its drawer; only on Data API endpoint pages.
      'doc-before': () => h(DataApiDebug),
      // "Enter console" button at the right end of the top bar.
      'nav-bar-content-after': () => h(ConsoleButton),
    })
  },
  enhanceApp({ router }: { router: any }) {
    setupInlineCopy(router)
  },
}
