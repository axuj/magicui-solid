import type { ComponentProps } from '@solidjs/web'

import { cva } from 'class-variance-authority'
import { omit } from 'solid-js'

import { cn } from '@/lib/utils'

type TextFieldProps = ComponentProps<'div'>

function TextField(props: TextFieldProps) {
  const others = omit(props, 'class')
  return <div class={cn('flex flex-col gap-1', props.class)} {...others} />
}

type TextFieldInputProps = ComponentProps<'input'>

function TextFieldInput(props: TextFieldInputProps) {
  const others = omit(props, 'type', 'class')
  return (
    <input
      type={props.type ?? 'text'}
      class={cn(
        `
          flex h-10 w-full rounded-md border border-input bg-transparent px-3
          py-2 text-sm ring-offset-background
          file:border-0 file:bg-transparent file:text-sm file:font-medium
          placeholder:text-muted-foreground
          focus-visible:ring-2 focus-visible:ring-ring
          focus-visible:ring-offset-2 focus-visible:outline-none
          disabled:cursor-not-allowed disabled:opacity-50
        `,
        props.class,
      )}
      {...others}
    />
  )
}

type TextFieldTextAreaProps = ComponentProps<'textarea'>

function TextFieldTextArea(props: TextFieldTextAreaProps) {
  const others = omit(props, 'class')
  return (
    <textarea
      class={cn(
        `
          flex min-h-20 w-full rounded-md border border-input bg-background px-3
          py-2 text-sm ring-offset-background
          placeholder:text-muted-foreground
          focus-visible:ring-2 focus-visible:ring-ring
          focus-visible:ring-offset-2 focus-visible:outline-none
          disabled:cursor-not-allowed disabled:opacity-50
        `,
        props.class,
      )}
      {...others}
    />
  )
}

const labelVariants = cva(
  `
    text-sm leading-none font-medium
    peer-disabled:cursor-not-allowed peer-disabled:opacity-70
  `,
  {
    variants: {
      variant: {
        label: '',
        description: 'font-normal text-muted-foreground',
        error: 'text-xs text-destructive',
      },
    },
    defaultVariants: {
      variant: 'label',
    },
  },
)

type TextFieldLabelProps = ComponentProps<'label'>

function TextFieldLabel(props: TextFieldLabelProps) {
  const others = omit(props, 'class')
  return <label class={cn(labelVariants(), props.class)} {...others} />
}

type TextFieldDescriptionProps = ComponentProps<'div'>

function TextFieldDescription(props: TextFieldDescriptionProps) {
  const others = omit(props, 'class')
  return <div class={cn(labelVariants({ variant: 'description' }), props.class)} {...others} />
}

type TextFieldErrorMessageProps = ComponentProps<'div'>

function TextFieldErrorMessage(props: TextFieldErrorMessageProps) {
  const others = omit(props, 'class')
  return <div class={cn(labelVariants({ variant: 'error' }), props.class)} {...others} />
}

export {
  TextField,
  TextFieldDescription,
  TextFieldErrorMessage,
  TextFieldInput,
  TextFieldLabel,
  TextFieldTextArea,
}
