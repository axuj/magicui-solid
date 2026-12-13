import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NoiseTexture } from '@/registry/magicui/noise-texture'

export function NoiseTextureDemo2() {
  return (
    <div class="flex justify-center p-4">
      <Card class="relative w-full max-w-md overflow-hidden border bg-card/80">
        <NoiseTexture noiseOpacity={0.45} />
        <CardHeader class="relative z-10 space-y-1 pb-4">
          <CardTitle class="text-xl">The weekly digest</CardTitle>
          <CardDescription>
            One email on Sundays—new components, tips, and changelog highlights.
            No spam, unsubscribe anytime.
          </CardDescription>
        </CardHeader>
        <CardContent class="relative z-10 space-y-4 pt-0">
          <Field>
            <FieldLabel for="newsletter-email">Email</FieldLabel>
            <Input
              id="newsletter-email"
              autocomplete="email"
              placeholder="you@company.com"
              type="email"
            />
          </Field>
          <Button class="w-full" type="button">
            Subscribe
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
