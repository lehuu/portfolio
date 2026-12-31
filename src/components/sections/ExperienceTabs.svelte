<script lang="ts">
  import { onMount } from 'svelte';
  import arrowLeftIcon from '../../icons/arrow-left.svg?raw';
  import arrowRightIcon from '../../icons/arrow-right.svg?raw';
  import type { Job } from '../../types';

  let { jobs }: { jobs: Job[] } = $props();

  let selected = $state(0);
  let tablist: HTMLDivElement;
  let hasOverflow = $state(false);
  let canScrollLeft = $state(false);
  let canScrollRight = $state(false);
  let indicator = $state({ x: 0, y: 0, width: 0, height: 0 });

  const job = $derived(jobs[selected]);

  function updateIndicator() {
    const tab = tablist.children[selected] as HTMLElement | undefined;
    if (!tab) return;
    indicator = {
      x: tab.offsetLeft,
      y: tab.offsetTop,
      width: tab.offsetWidth,
      height: tab.offsetHeight,
    };
  }

  function updateScrollButtons() {
    const { scrollLeft, scrollWidth, clientWidth } = tablist;
    canScrollLeft = scrollLeft > 0;
    canScrollRight = scrollLeft < scrollWidth - clientWidth - 1;
  }

  function scrollTabs(direction: -1 | 1) {
    tablist.scrollBy({ left: direction * tablist.clientWidth * 0.6, behavior: 'smooth' });
  }

  $effect(updateIndicator);

  onMount(() => {
    // Also fires when the layout switches between horizontal and vertical tabs
    const observer = new ResizeObserver(() => {
      hasOverflow = tablist.offsetWidth < tablist.scrollWidth;
      updateScrollButtons();
      updateIndicator();
    });
    observer.observe(tablist);
    return () => observer.disconnect();
  });
</script>

<div class="tab-view">
  <div class={['tabbar', { overflow: hasOverflow }]}>
    {#if hasOverflow}
      <button
        type="button"
        class="scroll-button start"
        onclick={() => scrollTabs(-1)}
        disabled={!canScrollLeft}
        aria-label="Scroll tab list left"
      >
        {@html arrowLeftIcon}
      </button>
    {/if}

    <div
      class="tablist"
      role="tablist"
      aria-label="Employers"
      bind:this={tablist}
      onscroll={updateScrollButtons}
    >
      {#each jobs as tab, index (tab.id)}
        <button
          type="button"
          role="tab"
          id="experience-tab-{index}"
          class="tab"
          aria-selected={selected === index}
          aria-controls="experience-panel"
          onclick={() => (selected = index)}
        >
          {tab.company}
        </button>
      {/each}
      <div
        class="indicator"
        style:--x="{indicator.x}px"
        style:--y="{indicator.y}px"
        style:--width="{indicator.width}px"
        style:--height="{indicator.height}px"
      ></div>
    </div>

    {#if hasOverflow}
      <button
        type="button"
        class="scroll-button end"
        onclick={() => scrollTabs(1)}
        disabled={!canScrollRight}
        aria-label="Scroll tab list right"
      >
        {@html arrowRightIcon}
      </button>
    {/if}
  </div>

  {#key selected}
    <div
      class="panel prose"
      role="tabpanel"
      id="experience-panel"
      aria-labelledby="experience-tab-{selected}"
    >
      <h4 class="title">
        {job.title}
        <a href={job.url} target="_blank">@{job.company}</a>
        {#if job.consultancy}
          <span class="via">via</span>
          <a href={job.consultancyUrl} target="_blank">@{job.consultancy}</a>
        {/if}
      </h4>
      <div class="dates">
        <time datetime={job.start.iso}>{job.start.label}</time> -
        {#if job.end}
          <time datetime={job.end.iso}>{job.end.label}</time>
        {:else}
          Present
        {/if}
      </div>
      <div class="tasks">{@html job.tasksHtml}</div>
    </div>
  {/key}
</div>

<style>
  .tabbar {
    position: relative;
    margin-bottom: var(--space-l);
  }

  .tabbar.overflow {
    width: calc(100% + var(--space-xl));
    margin-inline: calc(var(--space-xl) / -2);
  }

  .tablist {
    position: relative;
    display: flex;
    align-items: start;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tablist::-webkit-scrollbar {
    display: none;
  }

  .overflow .tablist {
    padding: 0 40px;
  }

  .tab {
    padding: var(--space-xs) var(--space-m);
    border-radius: var(--radius) var(--radius) 0 0;
    border-bottom: 2px solid var(--border-regular);
    white-space: nowrap;
    cursor: pointer;
    transition:
      color var(--theme-transition-time) ease,
      background var(--theme-transition-time) ease;
  }

  .tab[aria-selected='true'] {
    color: var(--accent);
    background: var(--hover-bg);
  }

  .tab:hover,
  .tab:active {
    color: var(--accent);
  }

  .tab:focus-visible {
    color: var(--accent);
    outline: none;
    box-shadow:
      inset 0 2px 0 var(--accent),
      inset -2px 0 0 var(--accent),
      inset 2px 0 0 var(--accent);
  }

  .indicator {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: var(--width);
    transform: translateX(var(--x));
    background: var(--accent);
    transition:
      width var(--theme-transition-time) ease 0.2s,
      height var(--theme-transition-time) ease 0.2s,
      transform var(--theme-transition-time) ease 0.2s;
  }

  .scroll-button {
    position: absolute;
    top: 0;
    z-index: 1;
    width: 40px;
    height: 44px;
    color: var(--text-strong);
    background-color: var(--background);
    cursor: pointer;
    transition:
      background var(--theme-transition-time) linear,
      color var(--theme-transition-time) linear;
  }

  .scroll-button :global(svg) {
    height: var(--font-size-s);
    margin: auto;
  }

  .scroll-button:active {
    color: var(--accent);
  }

  .scroll-button:disabled {
    opacity: 0.25;
    cursor: not-allowed;
  }

  .start {
    left: 0;
  }

  .end {
    right: 0;
  }

  .panel {
    animation: fade-in 0.5s;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .title {
    margin-bottom: var(--space-xs);
    font-size: inherit;
  }

  .via {
    font-weight: normal;
    color: var(--text);
  }

  .dates {
    margin-bottom: var(--space-l);
    font-size: var(--font-size-s);
  }

  .tasks :global(ul) {
    padding-left: var(--font-size-m);
  }

  .tasks :global(li) {
    margin-bottom: var(--space-m);
  }

  .tasks :global(li)::before {
    content: '•';
    display: inline-block;
    width: 1rem;
    margin-left: -1rem;
    color: var(--accent);
    font-weight: bold;
  }

  @media (min-width: 768px) {
    .tab-view {
      display: flex;
      gap: var(--space-l);
    }

    .tabbar,
    .tabbar.overflow {
      flex: 1 1 fit-content;
      width: 100%;
      max-width: 22ch;
      margin: 0;
    }

    .tablist,
    .overflow .tablist {
      flex-direction: column;
      padding: 0;
    }

    .tab {
      width: 100%;
      padding: var(--space-m);
      overflow: hidden;
      text-overflow: ellipsis;
      text-align: start;
      border-radius: 0 var(--radius) var(--radius) 0;
      border-bottom: none;
      border-left: 2px solid var(--border-regular);
    }

    .tab:focus-visible {
      box-shadow:
        inset 0 2px 0 var(--accent),
        inset 0 -2px 0 var(--accent),
        inset -2px 0 0 var(--accent);
    }

    .indicator {
      bottom: auto;
      top: 0;
      width: 2px;
      height: var(--height);
      transform: translateY(var(--y));
    }

    .scroll-button {
      display: none;
    }

    .panel {
      flex: 1 1 auto;
    }
  }
</style>
