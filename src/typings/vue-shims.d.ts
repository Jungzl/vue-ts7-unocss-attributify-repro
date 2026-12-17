import type { AttributifyAttributes } from '@unocss/preset-attributify'

declare module '@vue/runtime-core' {
  interface ComponentCustomProps extends AttributifyAttributes {}
}

declare module '@vue/runtime-dom' {
  interface HTMLAttributes extends AttributifyAttributes {}
}
