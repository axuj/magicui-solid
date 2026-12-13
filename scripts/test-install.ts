// Install smoke test: makes a throwaway Solid 2 project, installs components
// from the local registry with the shadcn CLI, and type-checks the result.
// Covers what the installation docs promise: the `~` alias resolves, the
// solid-ui button dependency comes along, and the installed files compile.
//
// The registry is served from public/r over a local port and referenced through
// components.json, the same way a user adds it. REGISTRY_URL stays untouched, so
// the CLI resolves the base color and the bare `utils` dependency against
// ui.shadcn.com exactly like a real install does.
//
// Requires `nub run registry` first, pnpm on PATH, and network access to npm,
// ui.shadcn.com (base color) and solid-ui.com (button and utils items).
//
// Usage:
//   nub run test:install
//   nub run test:install -- --keep            # keep the temp project
//   nub run test:install -- --only confetti   # install only these items

import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join, resolve } from 'node:path'
import { argv, cwd, env, exit } from 'node:process'

const args = argv.slice(2)
const keep = args.includes('--keep')
const onlyFlag = args.indexOf('--only')
const only = onlyFlag !== -1 ? args[onlyFlag + 1]?.split(',') : undefined
const items = only ?? ['rainbow-button', 'bento-grid', 'confetti', 'file-tree']

const root = cwd()
const registryDir = resolve(root, 'public/r')
const baseColor = 'neutral'
// Same CLI the registry is built with, so the test cannot drift with the latest
// release on npm.
const shadcnVersion = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).devDependencies.shadcn
const shadcn = `shadcn@${shadcnVersion}`

const packageJson = {
  name: 'magicui-install-smoke',
  private: true,
  type: 'module',
  dependencies: {
    '@solidjs/web': '2.0.5',
    'solid-js': '2.0.5',
  },
  devDependencies: {
    typescript: '^6.0.3',
  },
}

const tsconfig = {
  compilerOptions: {
    target: 'ESNext',
    module: 'ESNext',
    moduleResolution: 'bundler',
    jsx: 'preserve',
    jsxImportSource: '@solidjs/web',
    strict: true,
    skipLibCheck: true,
    paths: { '~/*': ['./src/*'] },
  },
  include: ['src'],
}

const viteConfig = `import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    alias: {
      '~': resolve('./src'),
    },
  },
})
`

function componentsJson(registryUrl: string) {
  return JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'default',
    rsc: false,
    tsx: true,
    tailwind: {
      config: '',
      css: 'src/styles/globals.css',
      baseColor,
      cssVariables: true,
      prefix: '',
    },
    aliases: {
      components: '~/components',
      utils: '~/lib/utils',
      ui: '~/components/ui',
      lib: '~/lib',
      hooks: '~/hooks',
    },
    iconLibrary: 'lucide',
    registries: {
      '@magicui-solid': `${registryUrl}/{name}.json`,
    },
  }, null, 2)
}

function run(
  command: string,
  options: { cwd: string, env?: Record<string, string> },
): Promise<{ ok: boolean, output: string }> {
  console.log(`  $ ${command}`)
  const started = Date.now()
  const timeout = Number(env.SMOKE_TIMEOUT ?? 10 * 60 * 1000)

  return new Promise((done) => {
    const child = spawn(command, {
      cwd: options.cwd,
      shell: true,
      // Closed stdin: a CLI prompt reads EOF instead of waiting forever.
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...env, ...options.env, CI: '1' },
    })

    let output = ''
    child.stdout?.on('data', (chunk) => {
      output += chunk
    })
    child.stderr?.on('data', (chunk) => {
      output += chunk
    })

    const timer = setTimeout(() => child.kill('SIGKILL'), timeout).unref()

    child.on('error', (error) => {
      clearTimeout(timer)
      done({ ok: false, output: String(error) })
    })
    child.on('close', (code) => {
      clearTimeout(timer)
      console.log(`    ${code === 0 ? 'ok' : 'failed'} in ${((Date.now() - started) / 1000).toFixed(1)}s`)
      done({ ok: code === 0, output: output.trim() })
    })
  })
}

function serveRegistry(): Promise<{ url: string, close: () => void }> {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname).replace(/^\/+/, '')
    const file = join(registryDir, path)
    if (!file.startsWith(registryDir) || !existsSync(file)) {
      response.writeHead(404).end('not found')
      return
    }
    const type = extname(file) === '.json' ? 'application/json' : 'text/plain'
    response.writeHead(200, { 'content-type': type }).end(readFileSync(file))
  })

  return new Promise((done) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      const port = typeof address === 'object' && address ? address.port : 0
      done({ url: `http://127.0.0.1:${port}`, close: () => server.close() })
    })
  })
}

function fail(step: string, output: string): never {
  console.error(`\n✗ ${step} failed`)
  if (output)
    console.error(output)
  exit(1)
}

async function main() {
  if (!existsSync(registryDir) || readdirSync(registryDir).length === 0)
    fail('registry', 'public/r is missing; run `nub run registry` first')
  if (!existsSync(resolve(root, '__generated__/registry.json')))
    fail('registry', '__generated__/registry.json is missing; run `nub run registry` first')

  // A stale public/r would still install, so compare it against the generated
  // registry before testing anything.
  const generated = JSON.parse(readFileSync(resolve(root, '__generated__/registry.json'), 'utf8')) as { items: Array<{ name: string }> }
  const expected = new Set(generated.items.map(item => `${item.name}.json`))
  const actual = new Set(readdirSync(registryDir).map(file => String(file)).filter(file => file.endsWith('.json') && file !== 'registry.json'))
  const stale = [...actual].filter(file => !expected.has(file))
  const absent = [...expected].filter(file => !actual.has(file))
  if (stale.length > 0 || absent.length > 0) {
    fail(
      'registry',
      `public/r is out of date, run \`nub run registry\`: stale [${stale.join(', ')}], missing [${absent.join(', ')}]`,
    )
  }

  const version = await run('pnpm --version', { cwd: root })
  if (!version.ok)
    fail('pnpm', version.output)

  const dir = `${join(tmpdir(), 'magicui-install-smoke')}-${Date.now()}`
  mkdirSync(join(dir, 'src/styles'), { recursive: true })
  writeFileSync(join(dir, 'package.json'), `${JSON.stringify(packageJson, null, 2)}\n`)
  writeFileSync(join(dir, 'tsconfig.json'), `${JSON.stringify(tsconfig, null, 2)}\n`)
  writeFileSync(join(dir, 'vite.config.ts'), viteConfig)
  writeFileSync(join(dir, 'src/styles/globals.css'), '@import "tailwindcss";\n')

  const registry = await serveRegistry()
  writeFileSync(join(dir, 'components.json'), `${componentsJson(registry.url)}\n`)

  console.log(`Temp project: ${dir}`)
  console.log(`Registry:     ${registry.url}`)

  try {
    console.log('\n› pnpm install')
    const install = await run('pnpm install', { cwd: dir })
    if (!install.ok)
      fail('pnpm install', install.output)

    console.log(`› shadcn add ${items.join(' ')}`)
    const add = await run(
      `npx --yes ${shadcn} add ${items.map(name => `@magicui-solid/${name}`).join(' ')} --yes --overwrite`,
      { cwd: dir },
    )
    if (!add.ok)
      fail('shadcn add', add.output)

    const missing = items.filter(name => !existsSync(join(dir, 'src/components/magicui', `${name}.tsx`)))
    if (missing.length > 0)
      fail('install output', `components missing after add: ${missing.join(', ')}`)
    if (!existsSync(join(dir, 'src/lib/utils.ts')))
      fail('install output', 'src/lib/utils.ts was not written')

    const componentDir = join(dir, 'src/components')
    const files = existsSync(componentDir)
      ? readdirSync(componentDir, { recursive: true })
          .map(file => String(file))
          .filter(file => file.endsWith('.tsx'))
      : []
    if (files.length === 0)
      fail('install output', 'no .tsx files were written under src/components')

    const badImports = files.filter(file => readFileSync(join(componentDir, file), 'utf8').includes('from \'@/'))
    if (badImports.length > 0)
      fail('alias rewrite', `@/ imports survived in ${badImports.join(', ')}`)

    const kobalte = files.filter(file => readFileSync(join(componentDir, file), 'utf8').includes('@kobalte/'))
    if (kobalte.length > 0)
      fail('kobalte', `${kobalte.join(', ')} still import @kobalte/core`)

    console.log('\n› tsc --noEmit')
    const check = await run('pnpm exec tsc --noEmit', { cwd: dir })
    if (!check.ok)
      fail('tsc', check.output)

    registry.close()
    if (keep) {
      console.log(`\n✓ Install smoke passed (${files.length} files); kept ${dir}`)
    }
    else {
      rmSync(dir, { recursive: true, force: true })
      console.log(`\n✓ Install smoke passed (${files.length} files)`)
    }
  }
  catch (error) {
    registry.close()
    console.error(`\nTemp project kept for inspection: ${dir}`)
    throw error
  }
}

main().catch((error) => {
  console.error(error)
  exit(1)
})
