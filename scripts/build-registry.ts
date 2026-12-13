import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { registry } from '../registry.ts'

// `shadcn build` overwrites the items it knows about but never deletes ones that
// were removed from registry.ts, so clear the output before regenerating.
rmSync('public/r', { recursive: true, force: true })

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const pins: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies }

// Items name their dependencies without versions, like the rest of the shadcn
// ecosystem. Prereleases are the exception: a beta can break between builds, so
// the tested version is pinned at build time from package.json instead of being
// written into registry.ts by hand.
function pinPrerelease(name: string): string {
  if (!name.startsWith('@ui-sdk/'))
    return name
  const pin = pins[name]
  if (!pin)
    throw new Error(`[registry] ${name} needs an entry in package.json`)
  return `${name}@${pin}`
}

const items = registry.items.map(item => item.dependencies?.length
  ? { ...item, dependencies: item.dependencies.map(pinPrerelease) }
  : item)

mkdirSync('__generated__', { recursive: true })
writeFileSync('__generated__/registry.json', `${JSON.stringify({ ...registry, items }, null, 1)}\n`)
console.log('✓ __generated__/registry.json generated from registry.ts')
