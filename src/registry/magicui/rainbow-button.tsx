import type { JSX } from '@solidjs/web'
import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'
import { omit } from 'solid-js'

import { cn } from '@/lib/utils'

const rainbowButtonVariants = cva(
  `
    group relative inline-flex shrink-0 animate-rainbow cursor-pointer
    items-center justify-center gap-2 rounded-sm text-sm font-medium
    whitespace-nowrap transition-all outline-none
    focus-visible:ring-[3px]
    disabled:pointer-events-none disabled:opacity-50
    aria-invalid:border-destructive
    [&_svg]:pointer-events-none [&_svg]:shrink-0
    [&_svg:not([class*='size-'])]:size-4
  `,
  {
    variants: {
      variant: {
        default: `
          border-0
          bg-[linear-gradient(#121213,#121213),linear-gradient(#121213_50%,rgba(18,18,19,0.6)_80%,rgba(18,18,19,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]
          bg-size-[200%] [background-clip:padding-box,border-box,border-box]
          bg-origin-border text-primary-foreground
          [border:calc(0.125rem)_solid_transparent]
          before:absolute before:bottom-[-20%] before:left-1/2 before:z-0
          before:h-1/5 before:w-3/5 before:-translate-x-1/2
          before:animate-rainbow
          before:bg-[linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]
          before:bg-size-[200%] before:filter-[blur(0.75rem)]
          dark:bg-[linear-gradient(#fff,#fff),linear-gradient(#fff_50%,rgba(255,255,255,0.6)_80%,rgba(0,0,0,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]
        `,
        outline: `
          border border-input border-b-transparent
          bg-[linear-gradient(#ffffff,#ffffff),linear-gradient(#ffffff_50%,rgba(18,18,19,0.6)_80%,rgba(18,18,19,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]
          bg-size-[200%] [background-clip:padding-box,border-box,border-box]
          bg-origin-border text-accent-foreground
          before:absolute before:bottom-[-20%] before:left-1/2 before:z-0
          before:h-1/5 before:w-3/5 before:-translate-x-1/2
          before:animate-rainbow
          before:bg-[linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]
          before:bg-size-[200%] before:filter-[blur(0.75rem)]
          dark:bg-[linear-gradient(#0a0a0a,#0a0a0a),linear-gradient(#0a0a0a_50%,rgba(255,255,255,0.6)_80%,rgba(0,0,0,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]
        `,
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-xl px-3 text-xs',
        lg: 'h-11 rounded-xl px-8',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type RainbowButtonProps = VariantProps<typeof rainbowButtonVariants> & {
  class?: string | undefined
  as?: 'a' | 'button'
  children?: JSX.Element
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: JSX.EventHandlerUnion<HTMLElement, MouseEvent>
}

function RainbowButton(props: RainbowButtonProps) {
  const others = omit(props, 'as', 'variant', 'size', 'class')
  const classes = () =>
    cn(rainbowButtonVariants({ variant: props.variant, size: props.size }), props.class)
  const rest = others as Record<string, unknown>

  return (
    <>
      {props.as === 'a'
        ? <a data-slot="button" class={classes()} {...rest} />
        : <button data-slot="button" class={classes()} {...rest} />}
    </>
  )
}

export { RainbowButton, rainbowButtonVariants }
export type { RainbowButtonProps }
