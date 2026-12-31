<script lang="ts">
  import { onMount } from 'svelte';
  import moonIcon from '../../icons/moon.svg?raw';
  import sunIcon from '../../icons/sun.svg?raw';

  // On means dark. The knob position and icons are drawn from <html data-theme>,
  // which an inline script sets before first paint, so the toggle never renders in
  // the wrong position before this component hydrates.
  let isDark = $state(false);

  onMount(() => {
    const root = document.documentElement;
    const sync = () => {
      isDark = root.dataset.theme === 'dark';
    };
    sync();

    // Keeps every toggle on the page in sync (desktop and mobile menu)
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  });

  function handleChange(event: Event) {
    const theme = (event.currentTarget as HTMLInputElement).checked ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }
</script>

<label class="theme-toggle">
  <input
    type="checkbox"
    role="switch"
    class="input"
    aria-label="Dark mode"
    checked={isDark}
    onchange={handleChange}
  />
  <span class="track" aria-hidden="true">
    <span class="knob">
      <span class="icon sun">{@html sunIcon}</span>
      <span class="icon moon">{@html moonIcon}</span>
    </span>
  </span>
</label>

<style>
  .theme-toggle {
    --track-width: 64px;
    --track-height: 32px;
    --knob-inset: 3px;
    --knob-size: calc(var(--track-height) - 2 * var(--knob-inset));

    position: relative;
    display: block;
    width: var(--track-width);
    height: var(--track-height);
    cursor: pointer;
  }

  /* Invisible, but covers the toggle so clicks and focus go to the real checkbox */
  .input {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .track {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: calc(var(--track-height) / 2);
    background-color: var(--toggle-track);
    box-shadow: inset 0 0 0 1px var(--toggle-border);
    transition: background-color var(--theme-transition-time) linear;
  }

  .input:focus-visible + .track {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .knob {
    position: absolute;
    top: var(--knob-inset);
    left: var(--knob-inset);
    width: var(--knob-size);
    height: var(--knob-size);
    border-radius: 50%;
    color: var(--toggle-icon);
    background-color: var(--toggle-knob);
    box-shadow: 0 1px 3px hsla(0, 0%, 0%, 0.3);
    transition:
      transform var(--theme-transition-time) ease,
      color var(--theme-transition-time) linear,
      background-color var(--theme-transition-time) linear,
      box-shadow var(--theme-transition-time) linear;
  }

  .theme-toggle:hover .knob {
    box-shadow:
      0 1px 3px hsla(0, 0%, 0%, 0.3),
      0 0 0 4px var(--hover-bg);
  }

  :global(:root[data-theme='dark']) .knob {
    transform: translateX(calc(var(--track-width) - var(--knob-size) - 2 * var(--knob-inset)));
  }

  .icon {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    transition:
      opacity var(--theme-transition-time) linear,
      transform var(--theme-transition-time) ease;
  }

  .icon :global(svg) {
    width: 60%;
    height: 60%;
  }

  .moon,
  :global(:root[data-theme='dark']) .sun {
    opacity: 0;
    transform: rotate(-90deg) scale(0.5);
  }

  :global(:root[data-theme='dark']) .moon {
    opacity: 1;
    transform: none;
  }
</style>
