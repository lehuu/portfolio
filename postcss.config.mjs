import postcssCustomMedia from 'postcss-custom-media';
import { breakpoints } from './src/styles/breakpoints.mjs';

// mobileXL -> mobile-xl
const toKebabCase = (name) => name.replace(/([a-z])([A-Z]+)/g, '$1-$2').toLowerCase();

// Adds the shared @custom-media definitions to every stylesheet, so components never import them
const injectBreakpoints = {
  postcssPlugin: 'inject-breakpoints',
  Once(root, { AtRule }) {
    for (const [name, px] of Object.entries(breakpoints).reverse()) {
      root.prepend(
        new AtRule({ name: 'custom-media', params: `--${toKebabCase(name)} (min-width: ${px}px)` })
      );
    }
  },
};

export default { plugins: [injectBreakpoints, postcssCustomMedia()] };
