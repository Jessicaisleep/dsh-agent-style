import * as React from 'react'
import { BRAND_CLAUDE, BRAND_DEEPSEEK, PALETTE_COLORING_BRAND } from '../../constants'
import { COMBINE_SVGS } from 'virtual:dsh-claude-style/generated'
import { PreviewCards } from '../../shared/preview-cards'
import { copy } from './copy'
import type { CopyKey } from './copy'
import type { Prefs } from '../../constants'
import type { SettingsRow, SettingsView } from './settings-controls'

/**
 * One-card skin switch: a skin is a palette preset plus the vendor lockup its
 * sidebar paints. Claude and DeepSeek keep the theme's own art; every other
 * skin selects the built-in brand preset named after it (`vendor-<id>`).
 */
interface SkinDef {
  id: string
  svg: string
  brand?: typeof BRAND_CLAUDE | typeof BRAND_DEEPSEEK
  labelKey: CopyKey
}

const SKINS: readonly SkinDef[] = [
  { id: 'claude', svg: 'claude', brand: BRAND_CLAUDE, labelKey: 'brandClaude' },
  { id: 'deepseek', svg: 'deepseek', brand: BRAND_DEEPSEEK, labelKey: 'brandDeepseek' },
  { id: 'workbuddy', svg: 'workbuddy', labelKey: 'palettePresetWorkbuddy' },
  { id: 'doubao', svg: 'doubao', labelKey: 'palettePresetDoubao' },
  { id: 'dumate', svg: 'dumate', labelKey: 'palettePresetDumate' },
  { id: 'wenxin', svg: 'wenxin', labelKey: 'palettePresetWenxin' },
  { id: 'coze', svg: 'coze', labelKey: 'palettePresetCoze' },
  { id: 'qwen', svg: 'qwen', labelKey: 'palettePresetQwen' },
  { id: 'qoder', svg: 'qoder', labelKey: 'palettePresetQoder' },
  { id: 'trae', svg: 'trae', labelKey: 'palettePresetTrae' },
  { id: 'sensenova', svg: 'sensenova', labelKey: 'palettePresetSensenova' },
  { id: 'zcode', svg: 'zcode', labelKey: 'palettePresetZcode' },
  { id: 'grok', svg: 'grok', labelKey: 'palettePresetGrok' },
  { id: 'antigravity', svg: 'antigravity', labelKey: 'palettePresetAntigravity' },
]

function skinOf(id: string): SkinDef | undefined {
  return SKINS.find(skin => skin.id === id)
}

/** The skin the page currently reads as: a skin id, the brand it follows, or '' for another scheme. */
function activeSkin(prefs: Prefs): string {
  if (skinOf(prefs.paletteColors) !== undefined) return prefs.paletteColors
  if (prefs.paletteColors === PALETTE_COLORING_BRAND) return prefs.brand === BRAND_DEEPSEEK ? 'deepseek' : 'claude'
  return ''
}

function pickSkin(id: string, write: SettingsView['write']) {
  const skin = skinOf(id)
  if (skin === undefined) return
  if (skin.brand !== undefined) write({ brand: skin.brand, paletteColors: skin.id, brandingPreset: '' })
  else write({ paletteColors: skin.id, brandingPreset: 'vendor-' + skin.id })
}

function SkinLockup(props: { svg: string }) {
  return React.createElement('span', {
    className: 'dsh-claude-brand-card-lockup',
    'aria-hidden': 'true',
    dangerouslySetInnerHTML: { __html: COMBINE_SVGS[props.svg] ?? '' },
  })
}

/** The Appearance tab's skin row, ahead of the brand and colour rows. */
export function skinRows(view: SettingsView): SettingsRow[] {
  const options = SKINS.map(skin => ({
    value: skin.id,
    label: copy(skin.labelKey),
    attributes: { 'data-skin': skin.id },
    content: [
      React.createElement(SkinLockup, { key: 'lockup', svg: skin.svg }),
      React.createElement('span', { key: 'name', className: 'dsh-claude-skin-name' }, copy(skin.labelKey)),
    ],
  }))
  return [{
    rank: 4,
    node: view.controls.row(
      'skin',
      copy('skinRowTitle'),
      copy('skinRowDesc'),
      React.createElement(PreviewCards<string>, {
        cardClass: 'dsh-claude-skin-card',
        options,
        value: activeSkin(view.prefs),
        write: (value: string) => pickSkin(value, view.write),
      }),
      { block: true },
    ),
  }]
}
