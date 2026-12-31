<script lang="ts">
  import { slide } from 'svelte/transition';
  import type { ArchiveProject } from '../../types';
  import IconLink from '../IconLink.svelte';
  import SectionHeader from '../SectionHeader.svelte';

  let { projects }: { projects: ArchiveProject[] } = $props();

  let isTableShown = $state(false);
  let expandedId = $state<string | null>(null);

  const transition = { duration: 250 };

  function toggleProject(id: string) {
    expandedId = expandedId === id ? null : id;
  }

  function handleRowClick(event: MouseEvent, id: string) {
    // Links and the title button handle their own clicks
    if ((event.target as Element).closest('a, button')) return;
    toggleProject(id);
  }
</script>

<button
  type="button"
  class="toggle"
  aria-expanded={isTableShown}
  aria-controls="project-archive"
  onclick={() => (isTableShown = !isTableShown)}
>
  {isTableShown ? 'Hide' : 'Show'} All Projects
</button>

{#if isTableShown}
  <div id="project-archive" class="archive" transition:slide={transition}>
    <SectionHeader title="All Projects" />
    <table>
      <thead>
        <tr>
          <th>Year</th>
          <th>Title</th>
          <th class="from-mobile-xl">Made at</th>
          <th class="from-tablet">Built with</th>
          <th>Link</th>
        </tr>
      </thead>
      <tbody>
        {#each projects as project (project.id)}
          <!-- The title button is the keyboard equivalent of clicking the row -->
          <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
          <tr class="project-row" onclick={(event) => handleRowClick(event, project.id)}>
            <td class="year">{project.year}</td>
            <td class="name">
              <button
                type="button"
                aria-expanded={expandedId === project.id}
                aria-controls="project-{project.id}"
                onclick={() => toggleProject(project.id)}
              >
                {project.name}
              </button>
            </td>
            <td class="company from-mobile-xl">{project.company ?? '⎯'}</td>
            <td class="from-tablet">
              <ul class="tech-list">
                {#each project.techstack as tech (tech)}
                  <li>{tech}</li>
                {/each}
              </ul>
            </td>
            <td class="link-cell">
              {#if project.links.length > 0}
                <ul class="links">
                  {#each project.links as link (link.link)}
                    <li><IconLink type={link.type} link={link.link} size="l" outline /></li>
                  {/each}
                </ul>
              {:else}
                ⎯
              {/if}
            </td>
          </tr>

          {#if expandedId === project.id}
            <tr class="detail-row" id="project-{project.id}">
              <td colspan="5">
                <div class="details" transition:slide={transition}>
                  {#if project.descriptionHtml.trim()}
                    {#if project.image}
                      <div class="detail-image">
                        <a href={project.url} target="_blank" tabindex="-1" aria-hidden="true">
                          <img
                            src={project.image.src}
                            srcset={project.image.srcset}
                            sizes={project.image.sizes}
                            width={project.image.width}
                            height={project.image.height}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                      </div>
                    {/if}
                    <div class="detail-text">
                      {#if project.company}
                        <div class="detail-company">Made at: {project.company}</div>
                      {/if}
                      <div class="prose">{@html project.descriptionHtml}</div>
                      <ul class="tech-list detail-tech">
                        {#each project.techstack as tech (tech)}
                          <li>{tech}</li>
                        {/each}
                      </ul>
                    </div>
                  {:else}
                    <div class="no-details">No description available</div>
                  {/if}
                </div>
              </td>
            </tr>
          {/if}
        {/each}
      </tbody>
    </table>
  </div>
{/if}

<style>
  .toggle {
    color: var(--accent);
    font-size: var(--font-size-m);
    cursor: pointer;
  }

  .toggle:hover,
  .toggle:focus-visible {
    text-decoration: underline;
  }

  .toggle:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: var(--space-xs);
    border-radius: var(--radius);
  }

  .archive {
    width: 100%;
    padding-top: var(--space-l);
  }

  table {
    width: 100%;
  }

  th {
    text-align: left;
  }

  td,
  th {
    padding: var(--space-s);
    vertical-align: middle;
  }

  td:first-child,
  th:first-child {
    padding-left: var(--space-m);
  }

  td:last-child,
  th:last-child {
    padding-right: var(--space-m);
  }

  .project-row {
    cursor: pointer;
  }

  .project-row:hover td,
  .project-row:focus-within td {
    background-color: var(--hover-bg);
  }

  .project-row td:first-child {
    border-radius: var(--radius-large) 0 0 var(--radius-large);
  }

  .project-row td:last-child {
    border-radius: 0 var(--radius-large) var(--radius-large) 0;
  }

  .year {
    width: 8ch;
    color: var(--accent);
  }

  .name {
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--text-strong);
    font-weight: 700;
    transition: color var(--theme-transition-time) linear;
  }

  .name button {
    font-weight: inherit;
    text-align: left;
    cursor: pointer;
  }

  .company {
    min-width: 18ch;
  }

  .link-cell {
    width: 0;
  }

  .links {
    display: flex;
    gap: var(--space-m);
  }

  .links li {
    line-height: 0;
  }

  .from-mobile-xl,
  .from-tablet {
    display: none;
  }

  /* Expanded project details */
  .detail-row td {
    padding: 0;
  }

  .details {
    position: relative;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    align-items: center;
    padding: var(--space-s) var(--space-m);
  }

  .detail-image {
    grid-area: 1 / 1 / -1 / -1;
    height: 100%;
    border-radius: var(--radius-large);
    box-shadow: var(--shadow-box);
  }

  .detail-image a {
    display: block;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
  }

  .detail-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: filter var(--theme-transition-time) linear;
  }

  .detail-text {
    grid-area: 1 / 1 / -1 / -1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
    max-width: 700px;
    overflow: hidden;
    padding: var(--space-m);
    border-radius: var(--radius-large);
    background-color: var(--background);
    opacity: 0.93;
    transition: background-color var(--theme-transition-time) linear;
  }

  .detail-text:only-child {
    padding: 0 var(--space-m);
  }

  .detail-company {
    margin-bottom: var(--space-s);
  }

  .detail-tech {
    margin: var(--space-m) 0 var(--space-l);
  }

  .no-details {
    grid-area: 1 / 1 / -1 / -1;
    text-align: center;
    font-size: var(--font-size-s);
  }

  @media (min-width: 640px) {
    .from-mobile-xl {
      display: table-cell;
    }

    .detail-company {
      display: none;
    }
  }

  @media (min-width: 768px) {
    .from-tablet {
      display: table-cell;
    }

    .detail-image {
      grid-area: 1 / 1 / -1 / 7;
      height: auto;
    }

    .detail-image img {
      height: auto;
      filter: grayscale(70%) contrast(1) brightness(90%);
    }

    .detail-image a:hover img {
      filter: none;
    }

    .detail-text {
      grid-area: 1 / 6 / -1 / -1;
      height: auto;
      text-align: right;
      padding: var(--space-m) 0 var(--space-m) var(--space-l);
    }

    .detail-text:only-child {
      grid-area: 1 / 1 / -1 / -1;
      width: 100%;
      max-width: none;
      text-align: left;
      padding: 0 var(--space-m);
    }

    .detail-tech {
      display: none;
    }
  }
</style>
