<script lang="ts">
  import { speak, speechSupported } from './speech'
  import type { ButtonSize, InstallPromptEvent, Settings } from './types'
  import { defaultSettings } from './types'

  interface Props {
    open: boolean
    settings: Settings
    voices: SpeechSynthesisVoice[]
    installPrompt: InstallPromptEvent | null
    installed: boolean
    hiddenCount: number
    onclose: () => void
    oninstall: () => void
    onshowall: () => void
  }

  let {
    open,
    settings = $bindable(),
    voices,
    installPrompt,
    installed,
    hiddenCount,
    onclose,
    oninstall,
    onshowall,
  }: Props = $props()

  let dialog: HTMLDialogElement | undefined = $state()

  $effect(() => {
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  })

  const sizes: { value: ButtonSize; label: string }[] = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ]

  const sortedVoices = $derived(
    [...voices].sort((a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name)),
  )

  const isAppleMobile =
    typeof navigator !== 'undefined' &&
    (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

  function test() {
    speak('Hello! This is how I sound.', settings)
  }

  function reset() {
    settings = { ...defaultSettings }
  }
</script>

<dialog bind:this={dialog} onclose={onclose} aria-labelledby="settings-title">
  <form method="dialog" class="sheet">
    <header>
      <h2 id="settings-title">Settings</h2>
      <button type="submit" class="close" aria-label="Close settings">✕</button>
    </header>

    <fieldset>
      <legend>Voice</legend>
      {#if !speechSupported()}
        <p class="note">This browser can't speak aloud. Try Chrome, Edge, Safari or Firefox.</p>
      {:else}
        <label>
          Voice
          <select bind:value={settings.voiceURI}>
            <option value={null}>Device default</option>
            {#each sortedVoices as voice (voice.voiceURI)}
              <option value={voice.voiceURI}>{voice.name} ({voice.lang}){voice.localService ? '' : ' · online'}</option>
            {/each}
          </select>
        </label>
        <label>
          Speed: {settings.rate.toFixed(1)}
          <input type="range" min="0.5" max="1.6" step="0.1" bind:value={settings.rate} />
        </label>
        <label>
          Pitch: {settings.pitch.toFixed(1)}
          <input type="range" min="0.5" max="1.8" step="0.1" bind:value={settings.pitch} />
        </label>
        <button type="button" class="secondary" onclick={test}>🔊 Test voice</button>
      {/if}
    </fieldset>

    <fieldset>
      <legend>Board</legend>
      <label class="check">
        <input type="checkbox" bind:checked={settings.speakOnTap} />
        Say each word when it is tapped
      </label>
      <label class="check">
        <input type="checkbox" bind:checked={settings.clearAfterSpeaking} />
        Clear the message after speaking it
      </label>
      <div class="sizes" role="radiogroup" aria-label="Button size">
        <span>Button size</span>
        {#each sizes as size (size.value)}
          <label class="pill">
            <input type="radio" name="size" value={size.value} bind:group={settings.buttonSize} />
            {size.label}
          </label>
        {/each}
      </div>
      {#if hiddenCount > 0}
        <button type="button" class="secondary" onclick={onshowall}>
          Show all {hiddenCount} hidden {hiddenCount === 1 ? 'word' : 'words'}
        </button>
      {/if}
    </fieldset>

    <fieldset>
      <legend>Install as an app</legend>
      {#if installed}
        <p class="note">Open AAC is installed and works without an internet connection.</p>
      {:else if installPrompt}
        <button type="button" class="primary" onclick={oninstall}>⬇️ Install Open AAC</button>
      {:else if isAppleMobile}
        <p class="note">On iPhone or iPad, open this page in Safari, tap the Share button, then tap <strong>Add to Home Screen</strong>.</p>
      {:else}
        <p class="note">Use your browser's menu and choose <strong>Install app</strong> or <strong>Add to Home screen</strong>. Once it has loaded, the board works offline.</p>
      {/if}
    </fieldset>

    <footer>
      <button type="button" class="secondary" onclick={reset}>Reset settings</button>
      <p class="note small">
        Everything stays on this device. Open AAC is free and open source:
        <a href="https://github.com/fossisawesome/open-aac" target="_blank" rel="noopener">source code</a>.
      </p>
    </footer>
  </form>
</dialog>

<style>
  dialog {
    width: min(560px, calc(100vw - 2rem));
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

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  h2 {
    margin: 0;
    font-size: 1.5rem;
  }

  .close {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid var(--brand);
    background: #fff;
    color: var(--brand);
    font-size: 1.2rem;
    cursor: pointer;
  }

  fieldset {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin: 0;
    padding: 1rem;
    border: 2px solid #d9d4c7;
    border-radius: 14px;
    background: #fff;
  }

  legend {
    padding: 0 0.4rem;
    font-weight: 800;
    font-size: 1.1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-weight: 600;
  }

  label.check {
    flex-direction: row;
    align-items: center;
    gap: 0.6rem;
  }

  input[type='checkbox'],
  input[type='radio'] {
    width: 1.4rem;
    height: 1.4rem;
    accent-color: var(--brand);
  }

  select,
  input[type='range'] {
    min-height: 44px;
    font: inherit;
    accent-color: var(--brand);
  }

  select {
    padding: 0.4rem;
    border: 2px solid #bdb6a6;
    border-radius: 10px;
    background: #fff;
  }

  .sizes {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
  }

  .pill {
    flex-direction: row;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.8rem;
    border: 2px solid #bdb6a6;
    border-radius: 999px;
  }

  .primary,
  .secondary {
    min-height: 48px;
    padding: 0.5rem 1rem;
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

  .secondary {
    background: #fff;
    color: var(--brand);
  }

  .note {
    margin: 0;
    line-height: 1.4;
  }

  .small {
    font-size: 0.9rem;
    color: var(--muted);
  }

  footer {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  a {
    color: var(--brand);
  }
</style>
