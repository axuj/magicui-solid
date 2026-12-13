import { For } from 'solid-js'

import { Dither, DITHER_PATTERNS } from '@/registry/magicui/dither'

export function DitherPatternsDemo() {
  return (
    <div class="grid w-full grid-cols-2 gap-3">
      <For each={DITHER_PATTERNS}>
        {pattern => (
          <div class="
            relative flex aspect-4/3 items-end overflow-hidden rounded-lg border
            bg-background p-2 select-none
          "
          >
            <Dither pattern={pattern} />
            <code class="
              relative rounded-md border bg-background/80 px-1.5 py-0.5
              font-mono text-xs text-foreground backdrop-blur-sm
            "
            >
              {pattern}
            </code>
          </div>
        )}
      </For>
    </div>
  )
}
