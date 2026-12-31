<script lang="ts">
  import moonIcon from '../../icons/moon.svg?raw';
  import sunIcon from '../../icons/sun.svg?raw';

  // The active icon is chosen in CSS from <html data-theme>, which an inline
  // script sets before first paint, so the button never renders the wrong icon.
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }
</script>

<button type="button" class="theme-switch" onclick={toggleTheme} aria-label="Switch theme">
  <span class="icon sun">{@html sunIcon}</span>
  <span class="icon moon">{@html moonIcon}</span>
</button>

<style>
  .theme-switch {
    position: relative;
    display: block;
    width: var(--font-size-xl);
    height: var(--font-size-xl);
    box-sizing: content-box;
    padding: var(--space-xs);
    border-radius: var(--radius);
    background: var(--theme-switch-bg);
    cursor: pointer;
  }

  .theme-switch:hover,
  .theme-switch:active {
    background: var(--theme-switch-hover-bg);
  }

  .theme-switch:focus-visible {
    outline: 2px solid var(--accent);
  }

  .icon {
    position: absolute;
    top: var(--space-xs);
    left: var(--space-xs);
    line-height: 0;
    color: var(--theme-switch-icon);
    transition: all var(--theme-transition-time) linear;
  }

  .icon :global(svg) {
    height: var(--font-size-xl);
    width: auto;
  }

  .sun {
    transform: rotate(360deg);
  }

  .moon,
  :global(:root[data-theme='dark']) .sun {
    visibility: hidden;
    opacity: 0;
    transform: rotate(0deg) scale(0.5);
  }

  :global(:root[data-theme='dark']) .moon {
    visibility: visible;
    opacity: 1;
    transform: rotate(-360deg);
  }

  @media (min-width: 768px) {
    .theme-switch,
    .icon :global(svg) {
      height: var(--font-size-l);
    }

    .theme-switch {
      width: var(--font-size-l);
    }
  }
</style>
