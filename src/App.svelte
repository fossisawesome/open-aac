<script lang="ts">
  import { onMount } from 'svelte'
  import AddWordDialog from './lib/AddWordDialog.svelte'
  import SentenceBar from './lib/SentenceBar.svelte'
  import SettingsDialog from './lib/SettingsDialog.svelte'
  import WordButton from './lib/WordButton.svelte'
  import { speak, stopSpeaking, watchVoices } from './lib/speech'
  import { load, save } from './lib/storage'
  import { defaultSettings, spoken, type CustomWords, type InstallPromptEvent, type Settings } from './lib/types'
  import { categories, quickWords, type Word } from './lib/vocab'

  let settings: Settings = $state({ ...defaultSettings, ...load<Partial<Settings>>('settings', {}) })
  let customWords: CustomWords = $state(load<CustomWords>('custom-words', {}))
  let hiddenIds: string[] = $state(load<string[]>('hidden', []))
  let activeId = $state(load<string>('category', categories[0].id))

  let message: Word[] = $state([])
  let editing = $state(false)
  let settingsOpen = $state(false)
  let addOpen = $state(false)
  let voices: SpeechSynthesisVoice[] = $state([])
  let installPrompt: InstallPromptEvent | null = $state(null)
  let installed = $state(false)
  let toast = $state('')
  let toastUndo: (() => void) | null = $state(null)
  let toastTimer: ReturnType<typeof setTimeout> | undefined

  $effect(() => save('settings', $state.snapshot(settings)))
  $effect(() => save('custom-words', $state.snapshot(customWords)))
  $effect(() => save('hidden', $state.snapshot(hiddenIds)))
  $effect(() => save('category', activeId))

  const active = $derived(categories.find((c) => c.id === activeId) ?? categories[0])
  const hidden = $derived(new Set(hiddenIds))
  const allWords = $derived([...active.words, ...(customWords[active.id] ?? [])])
  const visibleWords = $derived(editing ? allWords : allWords.filter((w) => !hidden.has(w.id)))

  function showToast(text: string, undo: (() => void) | null = null) {
    toast = text
    toastUndo = undo
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toast = ''
      toastUndo = null
    }, undo ? 7000 : 4000)
  }

  function undoToast() {
    toastUndo?.()
    toast = ''
    toastUndo = null
    clearTimeout(toastTimer)
  }

  function say(text: string) {
    speak(text, settings)
  }

  function pressWord(word: Word) {
    if (editing) {
      hiddenIds = hidden.has(word.id) ? hiddenIds.filter((id) => id !== word.id) : [...hiddenIds, word.id]
      return
    }
    message = [...message, word]
    if (settings.speakOnTap) say(spoken(word))
  }

  function speakMessage() {
    if (message.length === 0) return
    say(message.map(spoken).join(' '))
    if (settings.clearAfterSpeaking) message = []
  }

  function backspace() {
    stopSpeaking()
    message = message.slice(0, -1)
  }

  function clear() {
    stopSpeaking()
    message = []
  }

  function addWord(word: Word) {
    customWords = { ...customWords, [active.id]: [...(customWords[active.id] ?? []), word] }
    addOpen = false
    showToast(`Added “${word.label}” to ${active.label}.`)
  }

  function deleteWord(word: Word) {
    const categoryId = active.id
    const before = customWords[categoryId] ?? []
    const wasHidden = hidden.has(word.id)
    customWords = { ...customWords, [categoryId]: before.filter((w) => w.id !== word.id) }
    hiddenIds = hiddenIds.filter((id) => id !== word.id)
    showToast(`Deleted “${word.label}”.`, () => {
      customWords = { ...customWords, [categoryId]: before }
      if (wasHidden) hiddenIds = [...hiddenIds, word.id]
    })
  }

  async function install() {
    if (!installPrompt) return
    await installPrompt.prompt()
    const choice = await installPrompt.userChoice
    if (choice.outcome === 'accepted') installed = true
    installPrompt = null
  }

  function onTabKey(event: KeyboardEvent, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: categories.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (keys[event.key] + categories.length) % categories.length
    activeId = categories[next].id
    document.getElementById(`tab-${categories[next].id}`)?.focus()
  }

  onMount(() => {
    const stopWatching = watchVoices((list) => (voices = list))

    installed =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true

    const onBeforeInstall = (event: Event) => {
      event.preventDefault()
      installPrompt = event as InstallPromptEvent
    }
    const onInstalled = () => {
      installed = true
      installPrompt = null
      showToast('Open AAC is installed.')
    }
    const onOfflineReady = () => showToast('Ready to use offline.')

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    window.addEventListener('open-aac:offline-ready', onOfflineReady)

    return () => {
      stopWatching()
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
      window.removeEventListener('open-aac:offline-ready', onOfflineReady)
    }
  })
</script>

<main class="app size-{settings.buttonSize}">
  <header class="top">
    <h1>
      <svg viewBox="0 0 512 512" width="36" height="36" aria-hidden="true">
        <rect width="512" height="512" rx="112" fill="#1f4e79" />
        <path
          d="M120 140h272a40 40 0 0 1 40 40v136a40 40 0 0 1-40 40H236l-84 64v-64h-32a40 40 0 0 1-40-40V180a40 40 0 0 1 40-40z"
          fill="#fff"
        />
        <rect x="140" y="196" width="68" height="68" rx="14" fill="#f2c14e" />
        <rect x="222" y="196" width="68" height="68" rx="14" fill="#5aa469" />
        <rect x="304" y="196" width="68" height="68" rx="14" fill="#e07a3f" />
      </svg>
      Open AAC
    </h1>
    <div class="tools">
      {#if installPrompt && !installed}
        <button type="button" class="tool" onclick={install}><span aria-hidden="true">⬇️</span> Install</button>
      {/if}
      <button type="button" class="tool" class:on={editing} aria-pressed={editing} onclick={() => (editing = !editing)}>
        <span aria-hidden="true">✏️</span> {editing ? 'Done' : 'Edit'}
      </button>
      <button type="button" class="tool" onclick={() => (settingsOpen = true)}>
        <span aria-hidden="true">⚙️</span> Settings
      </button>
    </div>
  </header>

  <SentenceBar words={message} onspeak={speakMessage} onbackspace={backspace} onclear={clear} />

  <nav class="quick" aria-label="Quick words">
    {#each quickWords as word (word.id)}
      <button type="button" class="quick-word type-{word.type}" onclick={() => say(spoken(word))}>
        <span aria-hidden="true">{word.symbol}</span>
        {word.label}
      </button>
    {/each}
  </nav>

  <div class="tabs" role="tablist" aria-label="Word groups">
    {#each categories as cat, i (cat.id)}
      <button
        type="button"
        role="tab"
        id="tab-{cat.id}"
        class="tab"
        aria-selected={cat.id === active.id}
        aria-controls="board"
        tabindex={cat.id === active.id ? 0 : -1}
        onclick={() => (activeId = cat.id)}
        onkeydown={(e) => onTabKey(e, i)}
      >
        <span aria-hidden="true">{cat.symbol}</span>
        {cat.label}
      </button>
    {/each}
  </div>

  {#if editing}
    <p class="edit-note">
      <strong>Editing.</strong> Tap a word to hide or show it. Use <strong>Add word</strong> to make your own buttons.
      Tap <strong>Done</strong> when you're finished.
    </p>
  {/if}

  <div id="board" class="board" role="tabpanel" aria-labelledby="tab-{active.id}">
    {#each visibleWords as word (word.id)}
      <WordButton {word} {editing} hidden={hidden.has(word.id)} onpress={pressWord} ondelete={deleteWord} />
    {/each}
    {#if editing}
      <button type="button" class="add" onclick={() => (addOpen = true)}>
        <span aria-hidden="true">➕</span>
        Add word
      </button>
    {:else if visibleWords.length === 0}
      <p class="empty">All the words in {active.label} are hidden. Tap <strong>Edit</strong> to show them again.</p>
    {/if}
  </div>

  {#if toast}
    <div class="toast" role="status">
      <span>{toast}</span>
      {#if toastUndo}
        <button type="button" class="undo" onclick={undoToast}>Undo</button>
      {/if}
    </div>
  {/if}
</main>

<SettingsDialog
  open={settingsOpen}
  bind:settings
  {voices}
  {installPrompt}
  {installed}
  hiddenCount={hiddenIds.length}
  onclose={() => (settingsOpen = false)}
  oninstall={install}
  onshowall={() => (hiddenIds = [])}
/>

<AddWordDialog
  open={addOpen}
  categoryId={active.id}
  categoryLabel={active.label}
  onclose={() => (addOpen = false)}
  onsave={addWord}
/>

<style>
  .app {
    --cell: 116px;
    --symbol-size: 2.6rem;
    --label-size: 1.05rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-width: 1400px;
    min-height: 100dvh;
    margin: 0 auto;
    padding: max(0.75rem, env(safe-area-inset-top)) max(0.75rem, env(safe-area-inset-right))
      max(0.75rem, env(safe-area-inset-bottom)) max(0.75rem, env(safe-area-inset-left));
  }

  .size-small {
    --cell: 88px;
    --symbol-size: 2rem;
    --label-size: 0.95rem;
  }

  .size-large {
    --cell: 150px;
    --symbol-size: 3.4rem;
    --label-size: 1.25rem;
  }

  .top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }

  h1 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
    font-size: 1.5rem;
    color: var(--brand);
  }

  .tools {
    display: flex;
    gap: 0.4rem;
  }

  .tool {
    min-height: 48px;
    padding: 0.4rem 0.9rem;
    border: 2px solid var(--brand);
    border-radius: 12px;
    background: #fff;
    color: var(--brand);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .tool.on {
    background: var(--brand);
    color: #fff;
  }

  .quick {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.5rem;
  }

  .quick-word {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-height: 60px;
    border: 3px solid var(--type-border);
    border-radius: 14px;
    background: var(--type-bg);
    color: var(--ink);
    font: inherit;
    font-size: 1.2rem;
    font-weight: 800;
    cursor: pointer;
    touch-action: manipulation;
  }

  .quick-word span {
    font-size: 1.7rem;
  }

  .tabs {
    display: flex;
    gap: 0.4rem;
    overflow-x: auto;
    padding-bottom: 0.25rem;
    scrollbar-width: thin;
  }

  .tab {
    flex: none;
    display: flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 52px;
    padding: 0.4rem 0.9rem;
    border: 2px solid #bdb6a6;
    border-radius: 999px;
    background: #fff;
    color: var(--ink);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    touch-action: manipulation;
  }

  .tab span {
    font-size: 1.4rem;
  }

  .tab[aria-selected='true'] {
    border-color: var(--brand);
    background: var(--brand);
    color: #fff;
  }

  .edit-note {
    margin: 0;
    padding: 0.75rem 1rem;
    border: 2px dashed var(--brand);
    border-radius: 12px;
    background: #fff;
  }

  .board {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(var(--cell), 1fr));
    gap: 0.6rem;
    align-content: start;
    padding-bottom: 1rem;
  }

  .add {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.2em;
    min-height: var(--cell);
    border: 3px dashed var(--brand);
    border-radius: 14px;
    background: #fff;
    color: var(--brand);
    font: inherit;
    font-size: var(--label-size);
    font-weight: 800;
    cursor: pointer;
  }

  .add span {
    font-size: var(--symbol-size);
    line-height: 1;
  }

  .empty {
    grid-column: 1 / -1;
    margin: 1rem 0;
    font-size: 1.1rem;
  }

  .undo {
    min-height: 40px;
    padding: 0.3rem 0.9rem;
    border: 2px solid #fff;
    border-radius: 999px;
    background: transparent;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
  }

  .toast {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    position: fixed;
    left: 50%;
    bottom: max(1rem, env(safe-area-inset-bottom));
    transform: translateX(-50%);
    padding: 0.75rem 1.25rem;
    border-radius: 999px;
    background: var(--ink);
    color: #fff;
    font-weight: 700;
    box-shadow: 0 8px 24px rgb(0 0 0 / 0.25);
    z-index: 10;
  }

  @media (max-width: 640px) {
    h1 {
      font-size: 1.25rem;
    }
    .tool {
      padding: 0.4rem 0.6rem;
    }
    .quick-word {
      font-size: 1rem;
      flex-direction: column;
      gap: 0;
    }
  }
</style>
