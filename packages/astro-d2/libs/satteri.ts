import { fileURLToPath } from 'node:url'

import { find, html } from 'property-information'
import { defineMdastPlugin, type MdastPluginDefinition } from 'satteri'

import { renderD2Node, toHtmlNode, type MarkdownAstroD2Config } from './markdown'

export function satteriAstroD2(config: MarkdownAstroD2Config): MdastPluginDefinition {
  let d2Index = 0

  return defineMdastPlugin({
    name: 'astro-d2',
    options: { position: true },
    async code(node, ctx) {
      if (!ctx.fileURL) return
      if (node.lang !== 'd2') return

      const path = fileURLToPath(ctx.fileURL)
      const d2Node = await renderD2Node(config, node, { cwd: fileURLToPath(config.root), path }, d2Index++)

      if (d2Node.type === 'img') {
        // We render diagram images as `<img>` elements so that other plugins can process them correctly.
        // Sätteri uses `hProperties` keys as-is so they must be HAST property names, e.g. `dataZoomOff`.
        ctx.replaceNode(node, {
          type: 'd2Diagram',
          data: {
            hName: 'img',
            hProperties: Object.fromEntries(
              Object.entries(d2Node.attributes).map(([name, value]) => [find(html, name).property, value]),
            ),
          },
          children: [],
        })
        return
      }

      return ctx.fileURL.pathname.endsWith('.mdx')
        ? {
            type: 'mdxJsxFlowElement',
            name: 'Fragment',
            attributes: [{ type: 'mdxJsxAttribute', name: 'set:html', value: d2Node.html }],
            children: [],
          }
        : toHtmlNode(d2Node)
    },
  })
}
