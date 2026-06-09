#!/usr/bin/env node
/**
 * Install husky git hooks from frontend/ during `npm install`.
 * Skips silently if not in a git repo or if husky is unavailable
 * (e.g. inside CI / Docker build / when devDeps are skipped).
 */
import { existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(__dirname, '..')
const gitDir = resolve(repoRoot, '.git')

if (!existsSync(gitDir)) {
  console.log('[prepare] no .git directory, skip husky install')
  process.exit(0)
}

if (process.env.CI || process.env.HUSKY === '0') {
  console.log('[prepare] CI / HUSKY=0 detected, skip husky install')
  process.exit(0)
}

const result = spawnSync('npx', ['--no-install', 'husky'], {
  cwd: repoRoot,
  stdio: 'inherit',
  shell: true
})

if (result.status !== 0) {
  // Fall back to a soft install: just point core.hooksPath
  spawnSync('git', ['config', 'core.hooksPath', '.husky'], {
    cwd: repoRoot,
    stdio: 'inherit',
    shell: true
  })
}
