// Kind glyphs for ProjectRow placeholder tiles, from the design system's ProjectRow:
// 24px grid, drawn with a 1.5px round stroke in --icon-placeholder inside a dashed tile.
export const PLACEHOLDER_GLYPHS = {
  terminal: '<path d="M5 8l4 4-4 4M12 16h7"/>',
  window: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M4 9h16"/>',
  globe: '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="3.5" ry="8"/><path d="M4 12h16"/>',
} as const;

export type Placeholder = keyof typeof PLACEHOLDER_GLYPHS;
