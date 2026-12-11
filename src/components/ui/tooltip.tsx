import type { ComponentProps } from '@solidjs/web'
import {
  Tooltip as SdkTooltip,
  TooltipArrow as SdkTooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipTrigger as SdkTooltipTrigger,
} from '@ui-sdk/solid/tooltip'
import { omit } from 'solid-js'

import { cn } from '@/lib/utils'

type TooltipProps = ComponentProps<typeof SdkTooltip>

const Tooltip = (props: TooltipProps) => <SdkTooltip {...props} />
type TooltipTriggerProps = Omit<
  ComponentProps<typeof SdkTooltipTrigger>,
  'class'
> & {
  class?: string
}
function TooltipTrigger(props: TooltipTriggerProps) {
  return <SdkTooltipTrigger {...props} />
}
type TooltipContentProps = Omit<
  ComponentProps<typeof SdkTooltipContent>,
  'class'
> & {
  class?: string
}
function TooltipContent(props: TooltipContentProps) {
  const others = omit(props, 'class', 'children')
  return (
    <>
      <SdkTooltipContent
        class={cn(
          `
            z-50 inline-flex w-fit max-w-xs origin-(--transform-origin)
            items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs
            text-background
            has-data-[slot=kbd]:pr-1.5
            data-ending-style:animate-out data-ending-style:fade-out-0
            data-ending-style:zoom-out-95
            data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95
            data-[side=bottom]:slide-in-from-top-2
            data-[side=left]:slide-in-from-right-2
            data-[side=right]:slide-in-from-left-2
            data-[side=top]:slide-in-from-bottom-2
            **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate
            **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm
            data-[state=delayed-open]:animate-in
            data-[state=delayed-open]:fade-in-0
            data-[state=delayed-open]:zoom-in-95
          `,
          props.class,
        )}
        {...others}
      >
        {props.children}
        <SdkTooltipArrow class="
          z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-xs
          bg-foreground fill-foreground
        "
        />
      </SdkTooltipContent>
    </>
  )
}
export { Tooltip, TooltipContent, TooltipTrigger }
