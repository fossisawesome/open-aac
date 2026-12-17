// The built-in vocabulary. Symbols are emoji, so they need no image files,
// work offline and use the device's own emoji font.
//
// Word types follow a colour scheme based on the modified Fitzgerald Key,
// which many AAC systems use so that the same kind of word always has the
// same colour.

export type WordType =
  | 'people'
  | 'action'
  | 'describe'
  | 'thing'
  | 'social'
  | 'question'
  | 'little'
  | 'negative'

export interface Word {
  id: string
  label: string
  symbol: string
  type: WordType
  /** What is said aloud, if it differs from the label. */
  speech?: string
  /** True for words a user added themselves. */
  custom?: boolean
}

export interface Category {
  id: string
  label: string
  symbol: string
  words: Word[]
}

export const wordTypes: { type: WordType; label: string }[] = [
  { type: 'people', label: 'People and pronouns' },
  { type: 'action', label: 'Actions' },
  { type: 'describe', label: 'Describing words' },
  { type: 'thing', label: 'Things and places' },
  { type: 'social', label: 'Social words' },
  { type: 'question', label: 'Questions' },
  { type: 'little', label: 'Little words' },
  { type: 'negative', label: 'Important and no' },
]

type Row = [label: string, symbol: string, type: WordType, speech?: string]

export function slug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function category(id: string, label: string, symbol: string, rows: Row[]): Category {
  return {
    id,
    label,
    symbol,
    words: rows.map(([wordLabel, wordSymbol, type, speech]) => ({
      id: `${id}:${slug(wordLabel)}`,
      label: wordLabel,
      symbol: wordSymbol,
      type,
      ...(speech ? { speech } : {}),
    })),
  }
}

/** Buttons that are always on screen and speak straight away. */
export const quickWords: Word[] = [
  { id: 'quick:yes', label: 'Yes', symbol: '👍', type: 'social' },
  { id: 'quick:no', label: 'No', symbol: '👎', type: 'negative' },
  { id: 'quick:help', label: 'Help', symbol: '🙋', type: 'negative', speech: 'I need help' },
  { id: 'quick:stop', label: 'Stop', symbol: '✋', type: 'negative' },
]

export const categories: Category[] = [
  category('core', 'Core', '⭐', [
    ['I', '🙋', 'people'],
    ['you', '👉', 'people'],
    ['it', '📦', 'people'],
    ['want', '🤲', 'action'],
    ['need', '❗', 'action'],
    ['like', '❤️', 'action'],
    ['go', '🚶', 'action'],
    ['get', '🫴', 'action'],
    ['do', '🛠️', 'action'],
    ['make', '🧱', 'action'],
    ['look', '👀', 'action'],
    ['play', '🧸', 'action'],
    ['eat', '🍽️', 'action'],
    ['drink', '🥤', 'action'],
    ['help', '🆘', 'action'],
    ['more', '➕', 'describe'],
    ['all done', '✅', 'describe'],
    ['good', '😊', 'describe'],
    ['bad', '☹️', 'describe'],
    ['big', '🐘', 'describe'],
    ['little', '🐭', 'describe'],
    ['that', '👆', 'little'],
    ['here', '📍', 'little'],
    ['my', '🫵', 'little'],
    ['is', '🟰', 'little'],
    ['and', '🔗', 'little'],
    ['not', '🚫', 'negative'],
    ["don't", '⛔', 'negative', 'do not'],
    ['what', '❓', 'question'],
    ['where', '🗺️', 'question'],
  ]),
  category('social', 'Social', '👋', [
    ['hello', '👋', 'social'],
    ['goodbye', '👋', 'social'],
    ['please', '🙏', 'social'],
    ['thank you', '💐', 'social'],
    ['sorry', '😔', 'social'],
    ['excuse me', '🙇', 'social'],
    ['my name is', '📛', 'social'],
    ['how are you?', '🤗', 'social'],
    ["I'm fine", '🙂', 'social'],
    ['good job', '🏆', 'social'],
    ['wait', '⏳', 'social'],
    ['my turn', '☝️', 'social'],
    ['your turn', '👉', 'social'],
    ['again', '🔁', 'social'],
    ['I love you', '🥰', 'social'],
    ["I don't know", '🤷', 'social'],
    ['funny', '😂', 'social'],
    ['cool', '😎', 'social'],
  ]),
  category('feelings', 'Feelings', '😊', [
    ['happy', '😄', 'describe'],
    ['sad', '😢', 'describe'],
    ['angry', '😠', 'describe'],
    ['scared', '😨', 'describe'],
    ['worried', '😟', 'describe'],
    ['frustrated', '😤', 'describe'],
    ['excited', '🤩', 'describe'],
    ['calm', '😌', 'describe'],
    ['tired', '😴', 'describe'],
    ['bored', '😑', 'describe'],
    ['silly', '🤪', 'describe'],
    ['sick', '🤒', 'describe'],
    ['hurt', '🤕', 'describe'],
    ['hungry', '😋', 'describe'],
    ['thirsty', '🥵', 'describe'],
    ['too loud', '🙉', 'describe'],
    ['hot', '🔥', 'describe'],
    ['cold', '🥶', 'describe'],
    ['OK', '👌', 'describe', 'okay'],
    ['I feel', '💭', 'people'],
  ]),
  category('people', 'People', '👪', [
    ['I', '🙋', 'people'],
    ['me', '🙋', 'people'],
    ['you', '👉', 'people'],
    ['he', '👦', 'people'],
    ['she', '👧', 'people'],
    ['they', '🧑', 'people'],
    ['we', '👫', 'people'],
    ['everyone', '👨‍👩‍👧‍👦', 'people'],
    ['mom', '👩', 'people'],
    ['dad', '👨', 'people'],
    ['brother', '👦', 'people'],
    ['sister', '👧', 'people'],
    ['grandma', '👵', 'people'],
    ['grandpa', '👴', 'people'],
    ['baby', '👶', 'people'],
    ['friend', '🧑‍🤝‍🧑', 'people'],
    ['teacher', '🧑‍🏫', 'people'],
    ['doctor', '🧑‍⚕️', 'people'],
    ['nurse', '🩺', 'people'],
    ['bus driver', '🚌', 'people'],
  ]),
  category('actions', 'Actions', '🏃', [
    ['go', '🚶', 'action'],
    ['stop', '✋', 'action'],
    ['come', '🫳', 'action'],
    ['eat', '🍽️', 'action'],
    ['drink', '🥤', 'action'],
    ['play', '🧸', 'action'],
    ['read', '📖', 'action'],
    ['write', '✏️', 'action'],
    ['draw', '🖍️', 'action'],
    ['listen', '👂', 'action'],
    ['watch', '📺', 'action'],
    ['sleep', '🛌', 'action'],
    ['walk', '🚶', 'action'],
    ['run', '🏃', 'action'],
    ['sit', '🪑', 'action'],
    ['stand', '🧍', 'action'],
    ['wash', '🧼', 'action'],
    ['open', '📂', 'action'],
    ['close', '📁', 'action'],
    ['give', '🎁', 'action'],
    ['take', '✊', 'action'],
    ['finish', '🏁', 'action'],
    ['turn on', '💡', 'action'],
    ['turn off', '🌑', 'action'],
    ['feel', '💭', 'action'],
    ['think', '🤔', 'action'],
  ]),
  category('food', 'Food', '🍎', [
    ['water', '💧', 'thing'],
    ['juice', '🧃', 'thing'],
    ['milk', '🥛', 'thing'],
    ['apple', '🍎', 'thing'],
    ['banana', '🍌', 'thing'],
    ['grapes', '🍇', 'thing'],
    ['orange', '🍊', 'thing'],
    ['sandwich', '🥪', 'thing'],
    ['pizza', '🍕', 'thing'],
    ['pasta', '🍝', 'thing'],
    ['rice', '🍚', 'thing'],
    ['chicken', '🍗', 'thing'],
    ['cheese', '🧀', 'thing'],
    ['crackers', '🍘', 'thing'],
    ['cereal', '🥣', 'thing'],
    ['yogurt', '🍨', 'thing'],
    ['cookie', '🍪', 'thing'],
    ['snack', '🥨', 'thing'],
    ['breakfast', '🍳', 'thing'],
    ['lunch', '🍱', 'thing'],
    ['dinner', '🍲', 'thing'],
  ]),
  category('places', 'Places', '🏫', [
    ['home', '🏠', 'thing'],
    ['school', '🏫', 'thing'],
    ['classroom', '🧑‍🏫', 'thing'],
    ['bathroom', '🚻', 'thing'],
    ['outside', '🌳', 'thing'],
    ['inside', '🚪', 'thing'],
    ['playground', '🛝', 'thing'],
    ['park', '🏞️', 'thing'],
    ['library', '📚', 'thing'],
    ['cafeteria', '🍴', 'thing'],
    ['gym', '🏀', 'thing'],
    ['nurse office', '🏥', 'thing'],
    ['store', '🏪', 'thing'],
    ['car', '🚗', 'thing'],
    ['bus', '🚌', 'thing'],
    ['bed', '🛏️', 'thing'],
  ]),
  category('school', 'School', '🎒', [
    ['book', '📕', 'thing'],
    ['pencil', '✏️', 'thing'],
    ['paper', '📄', 'thing'],
    ['crayons', '🖍️', 'thing'],
    ['scissors', '✂️', 'thing'],
    ['glue', '🧴', 'thing'],
    ['computer', '💻', 'thing'],
    ['tablet', '📱', 'thing'],
    ['headphones', '🎧', 'thing'],
    ['backpack', '🎒', 'thing'],
    ['music', '🎵', 'thing'],
    ['art', '🎨', 'thing'],
    ['math', '🔢', 'thing'],
    ['recess', '⚽', 'thing'],
    ['break', '☕', 'thing'],
    ['quiet time', '🤫', 'thing'],
    ['toy', '🧸', 'thing'],
    ['game', '🎲', 'thing'],
  ]),
  category('describe', 'Describe', '🎨', [
    ['big', '🐘', 'describe'],
    ['little', '🐭', 'describe'],
    ['hot', '🔥', 'describe'],
    ['cold', '🧊', 'describe'],
    ['fast', '🐇', 'describe'],
    ['slow', '🐢', 'describe'],
    ['loud', '📢', 'describe'],
    ['quiet', '🤫', 'describe'],
    ['same', '🟰', 'describe'],
    ['different', '🔀', 'describe'],
    ['clean', '✨', 'describe'],
    ['dirty', '💩', 'describe'],
    ['wet', '💦', 'describe'],
    ['dry', '🏜️', 'describe'],
    ['red', '🟥', 'describe'],
    ['orange', '🟧', 'describe'],
    ['yellow', '🟨', 'describe'],
    ['green', '🟩', 'describe'],
    ['blue', '🟦', 'describe'],
    ['purple', '🟪', 'describe'],
    ['brown', '🟫', 'describe'],
    ['black', '⬛', 'describe'],
    ['white', '⬜', 'describe'],
    ['pink', '🩷', 'describe'],
  ]),
  category('little', 'Little words', '🔤', [
    ['a', '🅰️', 'little'],
    ['the', '🔤', 'little'],
    ['to', '➡️', 'little'],
    ['in', '📥', 'little'],
    ['on', '🔛', 'little'],
    ['off', '📴', 'little'],
    ['up', '⬆️', 'little'],
    ['down', '⬇️', 'little'],
    ['with', '🤝', 'little'],
    ['for', '🎁', 'little'],
    ['and', '🔗', 'little'],
    ['or', '⚖️', 'little'],
    ['but', '🔄', 'little'],
    ['now', '⏰', 'little'],
    ['later', '🕒', 'little'],
    ['first', '1️⃣', 'little'],
    ['next', '⏭️', 'little'],
    ['then', '➡️', 'little'],
    ['today', '📅', 'little'],
    ['tomorrow', '🌅', 'little'],
    ['yesterday', '🌙', 'little'],
  ]),
  category('questions', 'Questions', '❓', [
    ['what', '❓', 'question'],
    ['where', '🗺️', 'question'],
    ['who', '🧑', 'question'],
    ['when', '⏰', 'question'],
    ['why', '🤔', 'question'],
    ['how', '🛠️', 'question'],
    ['which', '👈', 'question'],
    ['can I', '🙋', 'question'],
    ['can you', '👉', 'question'],
    ['is it', '❔', 'question'],
    ['do you', '💬', 'question'],
    ['what time is it?', '🕐', 'question'],
  ]),
]
