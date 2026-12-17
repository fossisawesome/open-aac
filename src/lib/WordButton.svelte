<script lang="ts">
  import type { Word } from './vocab'

  interface Props {
    word: Word
    hidden?: boolean
    editing?: boolean
    onpress: (word: Word) => void
    ondelete?: (word: Word) => void
  }

  let { word, hidden = false, editing = false, onpress, ondelete }: Props = $props()

  const label = $derived(
    editing ? `${word.label}, ${hidden ? 'hidden, tap to show' : 'shown, tap to hide'}` : word.label,
  )
</script>

<div class="cell" class:hidden>
  <button
    type="button"
    class="word type-{word.type}"
    aria-label={label}
    aria-pressed={editing ? !hidden : undefined}
    onclick={() => onpress(word)}
  >
    <span class="symbol" aria-hidden="true">{word.symbol}</span>
    <span class="label" aria-hidden="true">{word.label}</span>
    {#if editing && hidden}
      <span class="badge" aria-hidden="true">Hidden</span>
    {/if}
  </button>
  {#if editing && word.custom && ondelete}
    <button type="button" class="delete" aria-label="Delete {word.label}" onclick={() => ondelete(word)}>✕</button>
  {/if}
</div>

<style>
  .cell {
    position: relative;
    display: flex;
  }

  .word {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.2em;
    min-height: var(--cell);
    padding: 0.4em 0.3em;
    border: 3px solid var(--type-border);
    border-radius: 14px;
    background: var(--type-bg);
    color: var(--ink);
    font: inherit;
    cursor: pointer;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    transition: transform 80ms ease;
  }

  .word:active {
    transform: scale(0.96);
  }

  .symbol {
    font-size: var(--symbol-size);
    line-height: 1;
  }

  .label {
    font-size: var(--label-size);
    font-weight: 700;
    line-height: 1.15;
    text-align: center;
    overflow-wrap: anywhere;
  }

  .hidden .word {
    opacity: 0.45;
    border-style: dashed;
  }

  .badge {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .delete {
    position: absolute;
    top: -8px;
    right: -8px;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 2px solid #fff;
    background: var(--danger);
    color: #fff;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
  }

  @media (prefers-reduced-motion: reduce) {
    .word {
      transition: none;
    }
    .word:active {
      transform: none;
    }
  }
</style>
