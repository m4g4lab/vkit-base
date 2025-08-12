import { presetIcons } from '@unocss/preset-icons'
import { presetRemToPx } from '@unocss/preset-rem-to-px'
import {
  defineConfig,
  presetAttributify,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [presetWind3(), presetAttributify(), presetIcons(), presetRemToPx()],
  transformers: [transformerVariantGroup(), transformerDirectives()],
})
