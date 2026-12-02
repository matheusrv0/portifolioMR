import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Sem `globals: true`, a Testing Library não limpa o DOM sozinha entre os testes.
afterEach(() => {
  // Testes de tokens rodam em `@vitest-environment node`, sem DOM.
  if (typeof document === 'undefined') return
  cleanup()
  document.documentElement.className = ''
  window.localStorage.clear()
})
