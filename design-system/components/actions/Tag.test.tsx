import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Tag } from './Tag'

const VARIANTS = ['cobalt', 'sand', 'glass', 'outline', 'code'] as const
const SIZES = ['sm', 'md', 'lg'] as const

describe('Tag', () => {
  it('padrão: sand, md, estático (não é controle)', () => {
    render(<Tag>React</Tag>)
    const tag = screen.getByText('React')
    expect(tag.tagName).toBe('SPAN')
    expect(tag).toHaveAttribute('data-variant', 'sand')
    expect(tag).toHaveAttribute('data-size', 'md')
    expect(screen.queryByRole('button')).toBeNull()
  })

  it.each(VARIANTS.flatMap((variant) => SIZES.map((size) => [variant, size] as const)))(
    'variante %s × tamanho %s',
    (variant, size) => {
      render(
        <Tag variant={variant} size={size}>
          Next.js
        </Tag>,
      )
      const tag = screen.getByText('Next.js')
      expect(tag).toHaveAttribute('data-variant', variant)
      expect(tag).toHaveAttribute('data-size', size)
      expect(tag.className).toContain(`--tag-pad-x-${size}`)
    },
  )

  it('code usa a fonte mono', () => {
    render(<Tag variant="code">Vite</Tag>)
    expect(screen.getByText('Vite')).toHaveClass('font-mono')
  })
})
