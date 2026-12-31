<script lang="ts">
  import external from '../icons/external-link.svg?raw';
  import github from '../icons/github.svg?raw';
  import githubOutline from '../icons/github-outline.svg?raw';
  import instagram from '../icons/instagram.svg?raw';
  import linkedin from '../icons/linkedin.svg?raw';
  import mail from '../icons/mail.svg?raw';
  import type { LinkType } from '../types';

  const icons = { external, github, githubOutline, instagram, linkedin, mail };
  const labels: Record<keyof typeof icons, string> = {
    external: 'Website',
    github: 'GitHub',
    githubOutline: 'GitHub',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    mail: 'E-mail',
  };

  interface Props {
    type: LinkType;
    link: string;
    size?: 'm' | 'l' | 'xl';
    // Use the lighter outlined GitHub icon
    outline?: boolean;
    tabindex?: number;
  }

  let { type, link, size = 'm', outline = false, tabindex }: Props = $props();

  const icon = $derived(outline && type === 'github' ? 'githubOutline' : type);
</script>

<a
  class="icon-link size-{size}"
  href={link}
  target={link.startsWith('mailto:') ? undefined : '_blank'}
  aria-label={labels[icon]}
  {tabindex}
>
  {@html icons[icon]}
</a>

<style>
  .icon-link {
    display: inline-block;
    color: var(--text-strong);
    transition: color var(--theme-transition-time) linear;
  }

  .icon-link:hover,
  .icon-link:active,
  .icon-link:focus-visible {
    color: var(--accent);
    transition: none;
  }

  .icon-link :global(svg) {
    height: 100%;
    width: auto;
  }

  .size-m {
    height: var(--font-size-m);
  }

  .size-l {
    height: var(--font-size-l);
  }

  .size-xl {
    height: var(--font-size-xl);
  }
</style>
