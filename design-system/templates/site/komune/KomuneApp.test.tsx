import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { KomuneApp } from './KomuneApp'
import { KomuneProvider } from './KomuneProvider'
import { KomuneTour } from './KomuneTour'

/** O app já aberto (sem a abertura) e sem esperas, com a lista de fluxos ao lado. */
function renderApp() {
  const user = userEvent.setup()
  const view = render(
    <KomuneProvider initial={{ booted: true }} instant>
      <KomuneApp progress={{ current: 1 }} owner={{ name: 'Ana Souza' }} />
      <KomuneTour />
    </KomuneProvider>,
  )
  const app = () => within(view.container.querySelector<HTMLElement>('.kmn')!)
  const tour = (name: RegExp) => screen.getByRole('button', { name })
  return { user, app, tour, view }
}

describe('KomuneApp (demonstração clicável)', () => {
  it('abre no Início com o nome do dono da conta e as abas do app', () => {
    const { app } = renderApp()
    expect(screen.getByRole('group', { name: 'App Komune, clicável' })).toBeInTheDocument()
    expect(app().getByText('Ana')).toBeInTheDocument()
    const tabs = app().getByRole('navigation', { name: 'Abas do app' })
    expect(within(tabs).getByRole('button', { name: /Início/ })).toHaveAttribute('aria-current', 'page')
  })

  it('compra um ingresso: evento, pagamento com Pix e o ingresso com QR Code', async () => {
    const { user, app, tour } = renderApp()
    await user.click(app().getByRole('button', { name: /^Festival de Verão,/ }))
    await user.click(app().getByRole('button', { name: 'Comprar ingresso' }))
    const sheet = app().getByRole('dialog')
    await user.click(within(sheet).getByRole('button', { name: /^Pagar R\$/ }))

    expect(await app().findByRole('heading', { name: 'Ingresso garantido' })).toBeInTheDocument()
    expect(app().getByRole('img', { name: 'QR Code do ingresso' })).toBeInTheDocument()
    expect(tour(/Comprar um ingresso/)).toHaveAttribute('data-done', 'true')
  })

  it('contrata um fornecedor: apresentação do Marketplace, filtro e pagamento retido', async () => {
    const { user, app, tour } = renderApp()
    await user.click(app().getByRole('button', { name: 'Marketplace' }))
    expect(app().getByRole('heading', { name: 'Pagamento retido até a entrega' })).toBeInTheDocument()
    await user.click(app().getByRole('button', { name: 'Entendi' }))

    await user.click(app().getByRole('button', { name: 'Som e luz' }))
    expect(app().queryByRole('button', { name: /^Fornecedor 1,/ })).not.toBeInTheDocument()
    await user.click(app().getByRole('button', { name: 'Produtor 1, Som e luz' }))
    await user.click(app().getByRole('button', { name: 'Contratar' }))
    await user.click(within(app().getByRole('dialog')).getByRole('button', { name: /^Confirmar e pagar/ }))

    expect(await app().findByText('Produtor 1 contratado')).toBeInTheDocument()
    expect(tour(/Contratar um fornecedor/)).toHaveAttribute('data-done', 'true')
  })

  it('planeja com a Komune AI: a sugestão vira um orçamento com fornecedores', async () => {
    const { user, app, tour } = renderApp()
    await user.click(app().getByRole('button', { name: 'Komune AI' }))
    await user.click(app().getByRole('button', { name: 'Quero fazer uma festa de aniversário' }))

    expect(await app().findByText('Total estimado')).toBeInTheDocument()
    expect(tour(/Planejar com a Komune AI/)).toHaveAttribute('data-done', 'true')

    await user.click(app().getByRole('button', { name: /Som e luz/ }))
    expect(app().getByRole('heading', { name: 'Produtor 1' })).toBeInTheDocument()
  })

  it('publica um evento: pede o nome antes e mostra o evento em Seus eventos', async () => {
    const { user, app, tour } = renderApp()
    await user.click(app().getByRole('button', { name: 'Criar' }))
    await user.click(app().getByRole('button', { name: 'Publicar evento' }))
    expect(app().getByRole('alert')).toHaveTextContent('Dê um nome ao evento.')
    expect(app().getByRole('textbox', { name: 'Nome do evento' })).toHaveFocus()

    await user.type(app().getByRole('textbox', { name: 'Nome do evento' }), 'Aniversário da Ana')
    await user.click(app().getByRole('button', { name: 'Publicar evento' }))
    expect(await app().findByRole('heading', { name: 'Evento publicado' })).toBeInTheDocument()
    await user.click(app().getByRole('button', { name: 'Concluir' }))

    expect(app().getByRole('button', { name: /^Aniversário da Ana,/ })).toBeInTheDocument()
    expect(tour(/Publicar um evento/)).toHaveAttribute('data-done', 'true')
  })

  it('busca em Descobrir eventos, com aviso quando nada bate e volta com Limpar filtros', async () => {
    const { user, app } = renderApp()
    await user.click(app().getByRole('button', { name: /Ver todos/ }))
    await user.type(app().getByRole('searchbox', { name: 'Buscar eventos' }), 'xyz')
    expect(app().getByText(/Nenhum evento com/)).toBeInTheDocument()

    await user.click(app().getByRole('button', { name: 'Limpar filtros' }))
    expect(app().getByRole('button', { name: /^Corrida da Orla,/ })).toBeInTheDocument()
  })

  it('curtir acende e apaga o coração do evento', async () => {
    const { user, app } = renderApp()
    const like = app().getByRole('button', { name: 'Curtir Festival de Verão' })
    expect(like).toHaveAttribute('aria-pressed', 'false')
    await user.click(like)
    expect(app().getByRole('button', { name: 'Curtir Festival de Verão' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('a lista ao lado leva ao começo de cada fluxo', async () => {
    const { user, app, tour } = renderApp()
    await user.click(tour(/Planejar com a Komune AI/))
    expect(app().getByRole('button', { name: 'Komune AI' })).toHaveAttribute('aria-current', 'page')

    await user.click(tour(/Comprar um ingresso/))
    expect(app().getByRole('heading', { name: 'Festival de Verão' })).toBeInTheDocument()
  })

  it('Esc fecha a folha aberta', async () => {
    const { user, app } = renderApp()
    await user.click(app().getByRole('button', { name: 'Criar' }))
    expect(app().getByRole('dialog')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(app().queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('nenhuma tela conversa com o visitante ("você")', async () => {
    const { user, app, view } = renderApp()
    for (const tab of ['Início', 'Komune AI', 'Marketplace', 'Perfil']) {
      await user.click(app().getByRole('button', { name: tab }))
      expect(view.container.textContent ?? '').not.toMatch(/você/i)
    }
  })
})
