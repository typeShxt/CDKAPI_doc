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
