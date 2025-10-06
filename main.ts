import {
	App,
	Editor,
	EditorPosition,
	EditorSuggest,
	EditorSuggestContext,
	EditorSuggestTriggerInfo,
	Plugin,
	TFile
} from 'obsidian';

class WordSuggest extends EditorSuggest<string> {
	// Use a Map to store the original casing of words, with lowercase as the key.
	private words: Map<string, string> = new Map();
	private wordFrequencies: Map<string, number> = new Map();

	constructor(app: App) {
		super(app);
	}

	getWords(content: string): void {
		this.words.clear();
		this.wordFrequencies.clear();
		const wordMatches = content.match(/[a-zA-Zа-яА-Я0-9_'-]+/g);
		if (!wordMatches) {
			return;
		}

		for (const word of wordMatches) {
			const lower = word.toLowerCase();

			// Count frequency
			const currentCount = this.wordFrequencies.get(lower) || 0;
			this.wordFrequencies.set(lower, currentCount + 1);

			// Check for an uppercase letter inside the word (after the first character).
			const hasInternalCapital = /[A-ZА-Я]/.test(word.slice(1));

			const valueToStore = hasInternalCapital ? word : lower;

			// Prefer the version with capitals if we encounter it.
			const existing = this.words.get(lower);
			if (!existing || hasInternalCapital) {
				this.words.set(lower, valueToStore);
			}
		}
	}

	onTrigger(
		cursor: EditorPosition,
		editor: Editor,
		file: TFile
	): EditorSuggestTriggerInfo | null {
		if (!file) return null;

		const content = editor.getValue();
		this.getWords(content);

		const line = editor.getLine(cursor.line);
		const currentWordMatch = line.substring(0, cursor.ch).match(/[a-zA-Zа-яА-Я0-9_'-]+$/);

		if (!currentWordMatch) {
			return null;
		}

		const currentWord = currentWordMatch[0];

		if (currentWord.length < 3) {
			return null;
		}

		return {
			start: { ...cursor, ch: cursor.ch - currentWord.length },
			end: cursor,
			query: currentWord,
		};
	}

	getSuggestions(context: EditorSuggestContext): string[] {
		const { query } = context;
		const lowercasedQuery = query.toLowerCase();
		const suggestions: string[] = [];

		for (const [key, value] of this.words.entries()) {
			if (key.length > lowercasedQuery.length && key.startsWith(lowercasedQuery)) {
				suggestions.push(value);
			}
		}

		return suggestions.sort((a, b) => {
			const freqA = this.wordFrequencies.get(a.toLowerCase()) || 0;
			const freqB = this.wordFrequencies.get(b.toLowerCase()) || 0;
			return freqB - freqA;
		});
	}

	renderSuggestion(suggestion: string, el: HTMLElement): void {
		el.setText(suggestion);
	}

	selectSuggestion(suggestion: string): void {
		if (!this.context) return;

		const { query } = this.context;
		let finalSuggestion = suggestion; // This has the original casing.

		const queryIsCapitalized = query.length > 0 && query[0] === query[0].toUpperCase() && query[0] !== query[0].toLowerCase();

		if (queryIsCapitalized) {
			const isMixedCase = suggestion.toLowerCase() !== suggestion && suggestion.toUpperCase() !== suggestion;

			// If the suggestion is a simple word (not CamelCase), capitalize it.
			if (!isMixedCase) {
				finalSuggestion = suggestion.charAt(0).toUpperCase() + suggestion.slice(1);
			}
			// Otherwise, trust the original casing of the CamelCase word.
		}

		this.context.editor.replaceRange(
			finalSuggestion,
			this.context.start,
			this.context.end
		);
	}
}

export default class AutocompletePlugin extends Plugin {
	onload() {
		this.registerEditorSuggest(new WordSuggest(this.app));
	}
}