/**
 * Plugin JS do oxlint com a regra `ds/restricted-syntax`.
 *
 * O config de aderência do dump (`_adherence.oxlintrc.json`) usava `no-restricted-syntax`, que o
 * oxlint não implementa. Este plugin roda os mesmos seletores AST (sintaxe esquery) — a lista de
 * seletores fica no `.oxlintrc.json` da raiz, junto com o resto do lint do projeto.
 */
export default {
  meta: { name: 'ds' },
  rules: {
    'restricted-syntax': {
      meta: {
        type: 'problem',
        docs: { description: 'Proíbe padrões que fogem do design system (valores crus, props inexistentes).' },
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: { selector: { type: 'string' }, message: { type: 'string' } },
            required: ['selector', 'message'],
          },
        },
      },
      create(context) {
        const visitor = {}
        for (const { selector, message } of context.options) {
          visitor[selector] = (node) => context.report({ node, message })
        }
        return visitor
      },
    },
  },
}
