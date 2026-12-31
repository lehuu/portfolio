<script lang="ts">
  let { title }: { title: string } = $props();
</script>

<div class="section-header">
  <div class="line"></div>
  <h3>{title}</h3>
  <div class="line"></div>
</div>

<style>
  .section-header {
    display: flex;
    align-items: center;
    gap: var(--space-m);
    margin-bottom: var(--space-l);
  }

  h3 {
    font-size: var(--font-size-xl);
    text-align: center;
    white-space: nowrap;
  }

  .line {
    flex: 1 1 100%;
    border-top: 1px solid var(--border-bold);
  }
</style>
