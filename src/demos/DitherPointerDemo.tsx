import { createSignal } from 'solid-js'

import { cn } from '@/lib/utils'
import { Dither } from '@/registry/magicui/dither'

export function DitherPointerDemo() {
  const [interactive, setInteractive] = createSignal(true)

  return (
    <div class="
      relative flex h-72 w-full items-end justify-center overflow-hidden
      rounded-lg border bg-background p-4 select-none
      md:h-100 md:p-6
    "
    >
      <Dither
        pattern="clouds"
        colors="var(--foreground)"
        dotSize={2}
        intensity={0.3}
        interactive={interactive()}
      />
      <button
        type="button"
        aria-pressed={interactive() ? 'true' : 'false'}
        onClick={() => setInteractive(on => !on)}
        class="
          relative flex h-9 items-center gap-2 rounded-full border
          bg-background/80 px-4 text-sm font-medium backdrop-blur-sm
          transition-[scale] duration-150 ease-out
          active:scale-[0.96]
        "
      >
        <span
          class={cn(
            'size-2 rounded-full',
            interactive() ? 'bg-emerald-500' : 'bg-muted-foreground/40',
          )}
        />
        Mouse interaction
        {' '}
        {interactive() ? 'on' : 'off'}
      </button>
    </div>
  )
}
