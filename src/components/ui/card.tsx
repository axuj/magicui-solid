import type { ComponentProps } from '@solidjs/web'
import { merge, omit } from 'solid-js'

import { cn } from '@/lib/utils'

type CardProps = ComponentProps<'div'> & {
  size?: 'default' | 'sm'
}

function Card(props: CardProps) {
  const local = merge({ size: 'default' } as const, props)
  const others = omit(props, 'class', 'size')
  return (
    <div
      class={cn(`
        group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl
        bg-card py-(--card-spacing) text-sm text-card-foreground ring-1
        ring-foreground/10 [--card-spacing:--spacing(4)]
        has-data-[slot=card-footer]:pb-0
        has-[>img:first-child]:pt-0
        data-[size=sm]:[--card-spacing:--spacing(3)]
        data-[size=sm]:has-data-[slot=card-footer]:pb-0
        *:[img:first-child]:rounded-t-xl
        *:[img:last-child]:rounded-b-xl
      `, local.class)}
      data-size={local.size}
      data-slot="card"
      {...others}
    />
  )
}

function CardHeader(props: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      {...props}
      class={cn(
        `
          group/card-header @container/card-header grid auto-rows-min
          items-start gap-1 rounded-t-xl px-(--card-spacing)
          has-data-[slot=card-action]:grid-cols-[1fr_auto]
          has-data-[slot=card-description]:grid-rows-[auto_auto]
          [.border-b]:pb-(--card-spacing)
        `,
        props.class,
      )}
    />
  )
}

function CardTitle(props: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      {...props}
      class={cn(`
        text-base/snug font-medium
        group-data-[size=sm]/card:text-sm
      `, props.class)}
    />
  )
}

function CardDescription(props: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      {...props}
      class={cn('text-sm text-muted-foreground', props.class)}
    />
  )
}

function CardAction(props: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      {...props}
      class={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        props.class,
      )}
    />
  )
}

function CardContent(props: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      {...props}
      class={cn('px-(--card-spacing)', props.class)}
    />
  )
}

function CardFooter(props: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      {...props}
      class={cn(`
        flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)
      `, props.class)}
    />
  )
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  type CardProps,
  CardTitle,
}
