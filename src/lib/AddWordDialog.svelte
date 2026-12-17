<script lang="ts">
  import { slug, wordTypes, type Word, type WordType } from './vocab'

  interface Props {
    open: boolean
    categoryLabel: string
    categoryId: string
    onclose: () => void
    onsave: (word: Word) => void
  }

  let { open, categoryLabel, categoryId, onclose, onsave }: Props = $props()

  let dialog: HTMLDialogElement | undefined = $state()
  let label = $state('')
  let symbol = $state('')
  let speech = $state('')
  let type: WordType = $state('thing')

  $effect(() => {
    if (!dialog) return
    if (open && !dialog.open) {
      label = ''
      symbol = ''
      speech = ''
      type = 'thing'
      dialog.showModal()
    }
    if (!open && dialog.open) dialog.close()
  })

  function submit(event: SubmitEvent) {
    event.preventDefault()
    const cleanLabel = label.trim()
    if (!cleanLabel) return
    const cleanSpeech = speech.trim()
    onsave({
      id: `custom:${categoryId}:${slug(cleanLabel) || 'word'}:${Date.now().toString(36)}`,
      label: cleanLabel,
      symbol: symbol.trim() || '💬',
      type,
      custom: true,
      ...(cleanSpeech && cleanSpeech !== cleanLabel ? { speech: cleanSpeech } : {}),
    })
  }
</script>

<dialog bind:this={dialog} onclose={onclose} aria-labelledby="add-title">
  <form class="sheet" onsubmit={submit}>
    <h2 id="add-title">Add a word to {categoryLabel}</h2>

    <label>
      Word or phrase
      <input bind:value={label} required maxlength="40" autocomplete="off" placeholder="e.g. Ms. Rivera" />
    </label>

    <label>
      Symbol (an emoji)
      <input bind:value={symbol} maxlength="16" autocomplete="off" placeholder="e.g. 🍓" />
      <span class="hint">Leave it empty to use 💬. On most keyboards the emoji key is next to the space bar.</span>
    </label>

    <label>
      What to say aloud (optional)
      <input bind:value={speech} maxlength="120" autocomplete="off" placeholder="Same as the word" />
    </label>

    <label>
      Colour group
      <select bind:value={type}>
        {#each wordTypes as option (option.type)}
          <option value={option.type}>{option.label}</option>
        {/each}
      </select>
    </label>

    <div class="preview type-{type}" aria-hidden="true">
      <span class="symbol">{symbol.trim() || '💬'}</span>
      <span class="label">{label.trim() || 'Preview'}</span>
    </div>

    <div class="actions">
      <button type="button" class="secondary" onclick={onclose}>Cancel</button>
      <button type="submit" class="primary" disabled={!label.trim()}>Add word</button>
    </div>
  </form>
</dialog>

<style>
  dialog {
    width: min(460px, calc(100vw - 2rem));
    max-height: calc(100dvh - 2rem);
    padding: 0;
    border: none;
    border-radius: 18px;
    color: var(--ink);
    background: var(--paper);
    box-shadow: 0 20px 60px rgb(0 0 0 / 0.3);
  }

  dialog::backdrop {
    background: rgb(0 0 0 / 0.45);
  }

  .sheet {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.25rem;
  }

  h2 {
    margin: 0;
    font-size: 1.4rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-weight: 600;
  }

  input,
  select {
    min-height: 48px;
    padding: 0.4rem 0.6rem;
    border: 2px solid #bdb6a6;
    border-radius: 10px;
    background: #fff;
    font: inherit;
  }

  .hint {
    font-weight: 400;
    font-size: 0.9rem;
    color: var(--muted);
  }

  .preview {
    align-self: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    width: 130px;
    padding: 0.6rem;
    border: 3px solid var(--type-border);
    border-radius: 14px;
    background: var(--type-bg);
  }

  .preview .symbol {
    font-size: 2.6rem;
    line-height: 1;
  }

  .preview .label {
    font-weight: 700;
    text-align: center;
    overflow-wrap: anywhere;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.6rem;
  }

  .primary,
  .secondary {
    min-height: 48px;
    padding: 0.5rem 1.1rem;
    border-radius: 12px;
    border: 2px solid var(--brand);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .primary {
    background: var(--brand);
    color: #fff;
  }

  .primary:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .secondary {
    background: #fff;
    color: var(--brand);
  }
</style>
