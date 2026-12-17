<script lang="ts">
  import type { Word } from './vocab'

  interface Props {
    words: Word[]
    onspeak: () => void
    onbackspace: () => void
    onclear: () => void
  }

  let { words, onspeak, onbackspace, onclear }: Props = $props()

  let strip: HTMLButtonElement | undefined = $state()

  // Keep the newest word in view when the sentence gets long.
  $effect(() => {
    void words.length
    if (strip) strip.scrollLeft = strip.scrollWidth
  })

  const sentence = $derived(words.map((w) => w.label).join(' '))
</script>

<section class="bar" aria-label="Message">
  <button
    type="button"
    class="strip"
    bind:this={strip}
    onclick={onspeak}
    disabled={words.length === 0}
    aria-label={words.length ? `Speak: ${sentence}` : 'Message is empty. Tap words below to build one.'}
  >
    {#if words.length === 0}
      <span class="placeholder">Tap words to build a message</span>
    {:else}
      {#each words as word, i (i)}
        <span class="chip type-{word.type}">
          <span class="chip-symbol" aria-hidden="true">{word.symbol}</span>
          <span class="chip-label">{word.label}</span>
        </span>
      {/each}
    {/if}
  </button>

  <div class="controls">
    <button type="button" class="control speak" onclick={onspeak} disabled={words.length === 0}>
      <span aria-hidden="true">🔊</span> Speak
    </button>
    <button type="button" class="control" onclick={onbackspace} disabled={words.length === 0} aria-label="Delete last word">
      <span aria-hidden="true">⌫</span> Back
    </button>
    <button type="button" class="control" onclick={onclear} disabled={words.length === 0} aria-label="Clear message">
      <span aria-hidden="true">🗑️</span> Clear
    </button>
  </div>

  <p class="visually-hidden" aria-live="polite">{sentence}</p>
</section>

<style>
  .bar {
    display: flex;
    gap: 0.5rem;
    align-items: stretch;
  }

  .strip {
    flex: 1;
    min-width: 0;
    min-height: 92px;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem;
    overflow-x: auto;
    border: 3px solid var(--brand);
    border-radius: 16px;
    background: #fff;
    color: var(--ink);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  .strip:disabled {
    cursor: default;
    border-style: dashed;
  }

  .placeholder {
    color: var(--muted);
    font-size: 1.15rem;
    padding-left: 0.4rem;
  }

  .chip {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 64px;
    padding: 0.25rem 0.5rem;
    border: 2px solid var(--type-border);
    border-radius: 10px;
    background: var(--type-bg);
  }

  .chip-symbol {
    font-size: 1.8rem;
    line-height: 1.1;
  }

  .chip-label {
    font-weight: 700;
    font-size: 1rem;
    white-space: nowrap;
  }

  .controls {
    display: grid;
    grid-template-columns: repeat(3, minmax(72px, 1fr));
    gap: 0.4rem;
  }

  .control {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.15rem;
    padding: 0.4rem;
    border: 2px solid var(--brand);
    border-radius: 14px;
    background: #fff;
    color: var(--brand);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .control span {
    font-size: 1.6rem;
  }

  .control.speak {
    background: var(--brand);
    color: #fff;
  }

  .control:disabled {
    opacity: 0.45;
    cursor: default;
  }

  @media (max-width: 640px) {
    .bar {
      flex-direction: column;
    }
    .controls {
      grid-template-columns: repeat(3, 1fr);
    }
    .control {
      flex-direction: row;
      min-height: 56px;
    }
  }
</style>
