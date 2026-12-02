/*
 * Inicia o Vitest com a letra do drive em maiúscula.
 *
 * No Windows, um terminal aberto em `c:\...` (minúsculo — o VS Code às vezes faz isso) faz o Vitest
 * carregar duas cópias de si mesmo, uma por `c:` e outra por `C:`, e todo teste falha com
 * "Vitest failed to find the current suite". Normalizar o diretório e o caminho do CLI evita isso.
 * Em macOS/Linux o caminho não começa com letra de drive e nada muda.
 */
import { spawnSync } from 'node:child_process'
import path from 'node:path'

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase())
const cli = path.join(cwd, 'node_modules', 'vitest', 'vitest.mjs')
const { status } = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], { cwd, stdio: 'inherit' })
process.exit(status ?? 1)
