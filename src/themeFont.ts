import type { TextStyle } from 'react-native'

import type { PaperTheme } from './Toaster'

/** The Paper (MD3) text variant each of the toaster's texts matches: `bodyMedium` for a 14/20 line, `bodySmall` for a smaller one, and
 * `titleLarge` for the history's heading. Only regular-weight variants, so a default theme's family is the body one on every platform
 * (Android's label and title-medium variants are `sans-serif-medium`). */
export type ThemeFontVariant = 'bodyMedium' | 'bodySmall' | 'titleLarge'

/** The font family a Paper theme draws `variant` in, as a style to lay under a text's own: only the family, so each text keeps its own size
 * and weight. Null without a theme, or with one that has no such variant (an MD2 theme), which leaves the text's style as it was. */
export const themeFont = (theme: PaperTheme | null | undefined, variant: ThemeFontVariant): TextStyle | null => {
  const fontFamily = theme?.fonts?.[variant]?.fontFamily
  return fontFamily ? { fontFamily } : null
}
