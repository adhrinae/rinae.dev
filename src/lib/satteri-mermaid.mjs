import { render } from 'pele'

/**
 * Sätteri MDAST plugin that renders ```mermaid fenced code blocks into static SVGs
 * at build time using `pele`.
 */
export function satteriMermaidPlugin() {
  return {
    name: 'mermaid',
    code(node, ctx) {
      if (node.lang !== 'mermaid') return

      const { svg } = render(node.value)
      ctx.replaceNode(node, {
        type: 'html',
        value: `<figure class="mermaid-diagram">${svg}</figure>`,
      })
    },
  }
}
