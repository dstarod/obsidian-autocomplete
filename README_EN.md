# Obsidian Autocomplete Plugin

A simple yet powerful plugin for Obsidian that provides word autocompletion based on the words already present in the current note.

## Features

- **Context-Aware Suggestions:** Scans the current file to provide relevant word suggestions as you type.
- **Smart Case Handling:**
    - Preserves `CamelCase` and `lowerCamelCase` words.
    - Intelligently capitalizes the inserted text if the word you're typing starts with a capital letter.
    - Case-insensitive matching for regular words.
- **Configurable Trigger:** Suggestions appear after typing 3 characters to avoid noise.
- **Lightweight:** No external dependencies, minimal performance impact.

## How it Works

The plugin maintains a dynamic dictionary of all unique words from the currently active file. It uses a `Map` to store the original casing of each word while using a lowercase version for searching. This approach preserves `CamelCase` structures while allowing for case-insensitive matching.

When you type, the plugin checks the current word against the dictionary and suggests completions. The replacement logic intelligently decides whether to capitalize the *inserted text* based on the casing of the word being typed.

## Installation

### From the Community Plugin Store (Recommended)

*This plugin is not yet available in the community store. Once it has been submitted and approved, you will be able to install it directly from within Obsidian.*

1.  Go to `Settings` > `Community plugins`.
2.  Make sure "Safe mode" is turned **off**.
3.  Click `Browse` to open the community plugin store.
4.  Search for "Autocomplete".
5.  Click `Install` and then `Enable`.

### From GitHub (using BRAT)

This is the recommended way to install the plugin for testing or if it is not yet in the main store.

1.  Install the **BRAT** plugin from the Obsidian Community Plugins store (`Obsidian42 - BRAT`).
2.  Enable the BRAT plugin.
3.  Open the command palette (Cmd/Ctrl + P) and run the command `BRAT: Add a beta plugin for testing`.
4.  Enter this repository's URL: `https://github.com/dstar-oss/obsidian-autocomplete`
5.  BRAT will install the plugin. You then need to enable it under `Settings` > `Community plugins`.

### Manual Installation

1.  Download the `main.js` and `manifest.json` files from the [latest release](https://github.com/dstar-oss/obsidian-autocomplete/releases).
2.  Navigate to your vault's plugins folder: `<YourVault>/.obsidian/plugins/`.
3.  Create a new folder named `obsidian-autocomplete`.
4.  Copy the downloaded `main.js` and `manifest.json` files into this new folder.
5.  Reload Obsidian (close and reopen the app or use the "Reload app without saving" command).
6.  Go to `Settings` > `Community plugins`, find "Autocomplete", and enable it.
