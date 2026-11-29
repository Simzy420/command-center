export type ImageGenModel = 'stills' | 'wan22' | 'wanExtend' | 'extendV2' | 'swapr';

/** Unknown or missing values stay on stills so a bad saved key cannot blank the widget. */
export function normalizeImageGenModel(raw: unknown): ImageGenModel {
  if (raw === 'wan22' || raw === 'wanExtend' || raw === 'extendV2' || raw === 'swapr') return raw;
  return 'stills';
}
