/**
 * Responsive breakpoints (min-width, in px). Single source of truth:
 * - CSS: custom media queries such as `@media (--tablet)`, generated in postcss.config.mjs
 * - Scripts: `minWidth('tablet')`
 */
export const breakpoints = /** @type {const} */ ({
  mobileS: 320,
  mobileL: 425,
  mobileXL: 640,
  tablet: 768,
});

/** @param {keyof typeof breakpoints} name */
export const minWidth = (name) => `(min-width: ${breakpoints[name]}px)`;
