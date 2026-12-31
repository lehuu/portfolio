<script lang="ts">
  import { onMount } from 'svelte';
  import closeIcon from '../../icons/close.svg?raw';
  import hamburgerIcon from '../../icons/hamburger.svg?raw';
  import { minWidth } from '../../styles/breakpoints.mjs';
  import type { NavItem } from '../../types';
  import ThemeSwitch from './ThemeSwitch.svelte';

  interface Props {
    items: NavItem[];
    resumeUrl: string;
  }

  let { items, resumeUrl }: Props = $props();

  let isMenuOpen = $state(false);
  let activeId = $state('');

  // Paused while a navigation click scrolls the page, so the highlight does not
  // flicker across every section the page passes on the way.
  let isTrackingPaused = false;

  $effect(() => {
    document.documentElement.classList.toggle('no-scroll', isMenuOpen);
  });

  function navigate(id: string) {
    activeId = id;
    isTrackingPaused = true;
    isMenuOpen = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') isMenuOpen = false;
  }

  onMount(() => {
    activeId = location.hash.slice(1);

    const tabletQuery = matchMedia(minWidth('tablet'));
    const closeMenuOnTablet = (event: MediaQueryListEvent) => {
      if (event.matches) isMenuOpen = false;
    };
    tabletQuery.addEventListener('change', closeMenuOnTablet);

    let scrollTimeout: ReturnType<typeof setTimeout>;
    const resumeTrackingAfterScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isTrackingPaused = false;
      }, 100);
    };
    document.addEventListener('scroll', resumeTrackingAfterScroll);

    // Highlight the section that takes up the most of the screen
    const visibleHeights = new Map<HTMLElement, number>();
    const thresholds = Array.from({ length: 9 }, (_, index) => index * 0.12).concat(1);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(entry.target as HTMLElement, entry.intersectionRect.height);
        }
        if (isTrackingPaused) return;

        let mostVisible: HTMLElement | undefined;
        let maxHeight = 0;
        for (const [section, height] of visibleHeights) {
          if (height > maxHeight) {
            mostVisible = section;
            maxHeight = height;
          }
        }
        activeId = mostVisible?.dataset.navSection ?? '';
      },
      { threshold: thresholds }
    );
    document
      .querySelectorAll<HTMLElement>('[data-nav-section]')
      .forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      clearTimeout(scrollTimeout);
      document.removeEventListener('scroll', resumeTrackingAfterScroll);
      tabletQuery.removeEventListener('change', closeMenuOnTablet);
    };
  });
</script>

<svelte:window onkeydown={handleKeydown} />

{#snippet navLinks()}
  {#each items as item (item.id)}
    <li>
      <a
        class={['pill-link', 'nav-link', { active: activeId === item.id }]}
        href="/#{item.id}"
        onclick={() => navigate(item.id)}
      >
        {item.label}
      </a>
    </li>
  {/each}
{/snippet}

<ul class="links">
  {@render navLinks()}
</ul>

<div class="buttons">
  <button
    type="button"
    class={['menu-button', { open: isMenuOpen }]}
    aria-label={isMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
    aria-expanded={isMenuOpen}
    aria-controls="mobile-menu"
    onclick={() => (isMenuOpen = !isMenuOpen)}
  >
    <span class="click-area"></span>
    <span class="menu-icon hamburger">{@html hamburgerIcon}</span>
    <span class="menu-icon close">{@html closeIcon}</span>
  </button>
  <a class="pill-link resume desktop-resume" href={resumeUrl} target="_blank">Résumé</a>
</div>

<div class="desktop-theme-switch">
  <ThemeSwitch />
</div>

<!-- Pointer-only shortcut; keyboard users close the menu with Escape -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class={['overlay', { open: isMenuOpen }]} onclick={() => (isMenuOpen = false)}></div>

<aside id="mobile-menu" class={['slide-in', { open: isMenuOpen }]} inert={!isMenuOpen}>
  <ul class="slide-in-links">
    {@render navLinks()}
  </ul>
  <a class="pill-link resume" href={resumeUrl} target="_blank">Résumé</a>
  <div class="slide-in-theme-switch">
    <ThemeSwitch />
  </div>
</aside>

<style>
  .links {
    display: none;
    gap: var(--space-xl);
    font-size: var(--font-size-s);
  }

  .nav-link {
    color: var(--text-strong);
  }

  .nav-link.active,
  .resume {
    color: var(--accent);
  }

  .buttons {
    display: flex;
    justify-content: flex-end;
  }

  .desktop-resume,
  .desktop-theme-switch {
    display: none;
  }

  .desktop-theme-switch {
    position: absolute;
    right: var(--space-l);
    top: calc(100% + var(--space-m));
  }

  /* Hamburger / close button */
  .menu-button {
    position: relative;
    z-index: 3;
    width: var(--font-size-l);
    height: var(--font-size-l);
    box-sizing: content-box;
    cursor: pointer;
  }

  .menu-button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: var(--space-xs);
    border-radius: var(--radius);
  }

  .click-area {
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(var(--font-size-l) * 2.5);
    height: calc(var(--font-size-l) * 2.5);
    transform: translate(-50%, -50%);
  }

  .menu-icon {
    position: absolute;
    top: 0;
    left: 50%;
    height: inherit;
    line-height: 0;
    color: var(--accent);
    transition: all var(--theme-transition-time) linear;
  }

  .menu-icon :global(svg) {
    height: 100%;
    width: auto;
  }

  /* The icons rotate in opposite directions while swapping */
  .close,
  .open .hamburger {
    visibility: hidden;
    opacity: 0;
    transform: translateX(-50%) rotate(0deg) scale(0.8);
  }

  .hamburger {
    transform: translateX(-50%) rotate(180deg);
  }

  .open .close {
    visibility: visible;
    opacity: 1;
    transform: translateX(-50%) rotate(-180deg);
  }

  /* Mobile slide-in menu */
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 1;
    background-color: var(--overlay);
    visibility: hidden;
    opacity: 0;
    transition:
      opacity var(--theme-transition-time) linear,
      visibility var(--theme-transition-time) linear,
      background-color var(--theme-transition-time) linear;
  }

  .overlay.open {
    visibility: visible;
    opacity: 1;
  }

  .slide-in {
    position: fixed;
    top: 0;
    right: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: min(75vw, 400px);
    height: 100vh;
    padding: var(--space-xxxl) var(--space-xs);
    border-top-left-radius: var(--radius-large);
    border-bottom-left-radius: var(--radius-large);
    box-shadow: var(--shadow-slide-in);
    background-color: var(--background);
    visibility: hidden;
    transform: translateX(100%);
    transition:
      transform var(--theme-transition-time) ease,
      visibility var(--theme-transition-time) ease,
      background-color var(--theme-transition-time) linear;
  }

  .slide-in.open {
    visibility: visible;
    transform: translateX(0);
  }

  .slide-in-links {
    margin-bottom: var(--space-xxl);
  }

  .slide-in-links li {
    margin-bottom: var(--space-xl);
    text-align: center;
  }

  .slide-in-theme-switch {
    position: absolute;
    top: var(--space-m);
    left: var(--space-xl);
  }

  @media (--tablet) {
    .links,
    .buttons {
      flex: 1 1 100%;
    }

    .links {
      display: flex;
      justify-content: center;
    }

    .desktop-resume,
    .desktop-theme-switch {
      display: block;
    }

    .menu-button,
    .overlay,
    .slide-in {
      display: none;
    }
  }
</style>
