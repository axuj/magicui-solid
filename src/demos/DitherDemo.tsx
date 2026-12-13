import { Dither } from '@/registry/magicui/dither'

export function DitherDemo() {
  return (
    <section class="
      relative isolate flex h-105 w-full flex-col items-center justify-center
      gap-4 overflow-hidden rounded-lg border bg-background px-4 pb-28
      text-center select-none
      md:h-125 md:gap-6 md:px-6 md:pb-24
    "
    >
      <Dither
        pattern="horizon"
        colors={[
          'var(--dither-low)',
          'var(--dither-mid)',
          'var(--dither-high)',
        ]}
        class="
          -z-10 [--dither-high:#4c1d95] [--dither-low:#c4b5fd]
          [--dither-mid:#7c3aed]
          dark:[--dither-high:#ede9fe] dark:[--dither-low:#2e1065]
          dark:[--dither-mid:#8b5cf6]
        "
      />
      <h1 class="
        max-w-xl text-3xl font-semibold tracking-tighter text-balance
        sm:text-4xl
        md:text-6xl
      "
      >
        Light, rendered one dot at a time
      </h1>
      <p class="
        max-w-md text-sm text-balance text-muted-foreground
        md:text-base
      "
      >
        An ordered dither that follows your theme and your brand colors.
      </p>
      <div class="
        flex flex-wrap justify-center gap-2
        md:gap-3
      "
      >
        <button
          type="button"
          class="
            h-9 rounded-full bg-foreground px-4 text-sm font-medium
            whitespace-nowrap text-background
            md:h-10 md:px-5
          "
        >
          Get started
        </button>
        <button
          type="button"
          class="
            h-9 rounded-full border bg-background/80 px-4 text-sm font-medium
            whitespace-nowrap backdrop-blur-sm
            md:h-10 md:px-5
          "
        >
          Learn more
        </button>
      </div>
    </section>
  )
}
