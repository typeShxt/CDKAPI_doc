import type MarkdownIt from 'markdown-it'

// `::: cards` wraps a bullet list. Each item `- [Title](link)：description`
// becomes a clickable card; the icon comes from the target page's `icon:`
// frontmatter (generate.mjs writes the link -> icon HTML map to icons.json).
export function cardsPlugin(md: MarkdownIt, icons: Record<string, string>) {
  md.block.ruler.before(
    'fence',
    'cdk_cards',
    (state, startLine, endLine, silent) => {
      if (state.sCount[startLine] - state.blkIndent >= 4) return false
      const lineAt = (n: number) => state.src.slice(state.bMarks[n] + state.tShift[n], state.eMarks[n]).trim()
      if (!/^:::\s*cards\s*$/.test(lineAt(startLine))) return false
      if (silent) return true
      let next = startLine + 1
      while (next < endLine && lineAt(next) !== ':::') next++
      if (next >= endLine) return false

      const oldParent = state.parentType
      const oldMax = state.lineMax
      state.parentType = 'cdk_cards' as typeof state.parentType
      state.lineMax = next
      const open = state.push('cdk_cards_open', 'div', 1)
      open.block = true
      open.map = [startLine, next]
      open.attrSet('class', 'cdk-cards')
      state.md.block.tokenize(state, startLine + 1, next)
      const close = state.push('cdk_cards_close', 'div', -1)
      close.block = true
      state.parentType = oldParent
      state.lineMax = oldMax
      state.line = next + 1
      return true
    },
    { alt: ['paragraph', 'reference', 'blockquote', 'list'] },
  )

  md.core.ruler.push('cdk_cards', (state) => {
    const tokens = state.tokens
    let inside = 0
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]
      if (t.type === 'cdk_cards_open') inside++
      else if (t.type === 'cdk_cards_close') inside--
      if (!inside) continue
      if (t.type === 'bullet_list_open' || t.type === 'bullet_list_close') {
        t.tag = 'div'
        if (t.nesting === 1) t.attrSet('class', 'cdk-cards-list')
      }
      if (t.type !== 'list_item_open') continue

      const inline = tokens[i + 2]
      if (!inline || inline.type !== 'inline' || !inline.children) continue
      const kids = inline.children
      const a = kids.findIndex((k) => k.type === 'link_open')
      const b = kids.findIndex((k) => k.type === 'link_close')
      if (a !== 0 || b < 0) continue

      const href = kids[a].attrGet('href') ?? ''
      const render = (nodes: typeof kids) => md.renderer.renderInline(nodes, md.options, state.env)
      const rest = kids.slice(b + 1)
      if (rest[0]?.type === 'text') rest[0].content = rest[0].content.replace(/^\s*[：:]\s*/, '')
      const title = render(kids.slice(a + 1, b))
      const desc = render(rest).trim()
      const icon = icons[href.split('#')[0]]

      t.tag = 'a'
      t.attrSet('class', 'cdk-card')
      t.attrSet('href', href)
      for (let j = i + 1; j < tokens.length; j++) {
        if (tokens[j].type === 'list_item_close') { tokens[j].tag = 'a'; break }
      }
      const html = new state.Token('html_inline', '', 0)
      html.content =
        (icon ? `<span class="cdk-card-ico">${icon}</span>` : '') +
        `<span class="cdk-card-title">${title}</span>` +
        (desc ? `<span class="cdk-card-desc">${desc}</span>` : '')
      inline.children = [html]
    }
  })
}

// ::: steps  >  ::: step Title   -> numbered timeline (CSS counters, no JS).
// ::: tabs   >  ::: tab Label    -> tab switcher; the radios keep it JS-free so
//                                   it also works in the static build.
export function stepsAndTabsPlugin(md: MarkdownIt) {
  const fenceRe = (name: string) => new RegExp(`^${name}(?:\\s+(.*))?$`)
  type Info = { name: string; title: string }

  const register = (name: string, parent: string | null, openHtml: (title: string, ctx: { id: string; first: boolean }) => string, closeHtml: string) => {
    md.block.ruler.before(
      'fence',
      `cdk_${name}`,
      (state, startLine, endLine, silent) => {
        if (state.sCount[startLine] - state.blkIndent >= 4) return false
        const line = state.src.slice(state.bMarks[startLine] + state.tShift[startLine], state.eMarks[startLine])
        const m = /^(:{3,})\s*(.*?)\s*$/.exec(line)
        if (!m) return false
        const mm = fenceRe(name).exec(m[2])
        if (!mm) return false
        if (silent) return true
        const fenceLen = m[1].length

        let next = startLine + 1
        let depth = 0
        for (; next < endLine; next++) {
          const l = state.src.slice(state.bMarks[next] + state.tShift[next], state.eMarks[next])
          const c = /^(:{3,})\s*(.*?)\s*$/.exec(l)
          if (!c) continue
          if (c[2] && c[1].length === fenceLen) depth++
          else if (!c[2] && c[1].length === fenceLen) { if (depth === 0) break; depth-- }
        }
        if (next >= endLine) return false

        const open = state.push(`cdk_${name}_open`, 'div', 1)
        open.block = true
        open.map = [startLine, next]
        open.meta = { title: mm[1] ?? '' }
        const oldParent = state.parentType
        const oldMax = state.lineMax
        state.parentType = 'container' as typeof state.parentType
        state.lineMax = next
        state.md.block.tokenize(state, startLine + 1, next)
        state.parentType = oldParent
        state.lineMax = oldMax
        const close = state.push(`cdk_${name}_close`, 'div', -1)
        close.block = true
        state.line = next + 1
        return true
      },
      { alt: ['paragraph', 'reference', 'blockquote', 'list'] },
    )
    void parent
    void openHtml
    void closeHtml
  }

  register('steps', null, () => '', '')
  register('step', 'steps', () => '', '')
  register('tabs', null, () => '', '')
  register('tab', 'tabs', () => '', '')

  let uid = 0
  const esc = (s: string) => md.utils.escapeHtml(s)
  const inline = (s: string) => md.renderInline(s)

  md.renderer.rules.cdk_steps_open = () => '<div class="cdk-steps">\n'
  md.renderer.rules.cdk_steps_close = () => '</div>\n'
  md.renderer.rules.cdk_step_open = (tokens, i) =>
    `<div class="cdk-step"><div class="cdk-step-head">${inline(tokens[i].meta.title)}</div><div class="cdk-step-body">\n`
  md.renderer.rules.cdk_step_close = () => '</div></div>\n'

  // Tabs: collect labels of the direct child tabs in a core rule so the tab bar
  // can be emitted before the panels.
  md.core.ruler.push('cdk_tabs_ids', (state) => {
    const stack: { id: string; labels: string[] }[] = []
    for (const t of state.tokens) {
      if (t.type === 'cdk_tabs_open') {
        const g = { id: `cdk-tabs-${++uid}`, labels: [] as string[] }
        stack.push(g)
        t.meta = { ...t.meta, group: g }
      } else if (t.type === 'cdk_tabs_close') {
        stack.pop()
      } else if (t.type === 'cdk_tab_open' && stack.length) {
        const g = stack[stack.length - 1]
        t.meta = { ...t.meta, group: g, index: g.labels.length }
        g.labels.push(t.meta.title)
      }
    }
  })
  md.renderer.rules.cdk_tabs_open = (tokens, i) => {
    const g = tokens[i].meta.group as { id: string; labels: string[] }
    const radios = g.labels
      .map((_, n) => `<input class="cdk-tab-radio" type="radio" name="${g.id}" id="${g.id}-${n}"${n === 0 ? ' checked' : ''}>`)
      .join('')
    const bar = g.labels.map((l, n) => `<label class="cdk-tab-label" for="${g.id}-${n}">${esc(l)}</label>`).join('')
    return `<div class="cdk-tabs" data-n="${g.labels.length}">${radios}<div class="cdk-tab-bar">${bar}</div>\n`
  }
  md.renderer.rules.cdk_tabs_close = () => '</div>\n'
  md.renderer.rules.cdk_tab_open = (tokens, i) => `<div class="cdk-tab-panel" data-i="${tokens[i].meta.index}">\n`
  md.renderer.rules.cdk_tab_close = () => '</div>\n'
}
