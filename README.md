# Persistent Markdown Checkboxes

> A fork of [bierner/markdown-checkbox](https://github.com/mjbvz/vscode-markdown-checkboxes) with **persistent checkbox toggling** — clicking a checkbox in the markdown preview updates the source file.

## Why this fork?

The original extension renders `- [ ]` / `- [x]` checkboxes in VS Code's markdown preview, but toggling them is cosmetic only — the source document is never updated. This fork incorporates [PR #26](https://github.com/mjbvz/vscode-markdown-checkboxes/pull/26) by [mglst](https://github.com/mglst) which makes checkbox clicks persist back to the source file.

**Use case:** Ticking off items in DEV/QA verification scripts directly from the markdown preview.

## Features

- Renders `- [ ]` and `- [x]` checkboxes in VS Code's built-in markdown preview
- Renders checkboxes in markdown cells in notebooks
- **Clicking a checkbox in the preview toggles the corresponding `[ ]` / `[x]` in the source document**
- Supports `-`, `*`, `+`, and numbered list (`1.`) checkbox syntax

## Installation (from VSIX)

This extension is not published to the marketplace. Install from a local `.vsix` file:

```bash
code --install-from-vsix persistent-markdown-checkboxes-0.5.0.vsix
```

Or in VS Code: **Extensions** → **⋯** menu → **Install from VSIX…**

## Building from source

```bash
npm install
npm run package
npm run package-web
npm run build-notebook
npx @vscode/vsce package --no-dependencies
```

This produces a `.vsix` file in the project root.

## Configuration

| Setting | Default | Description |
|---|---|---|
| `markdown-checkboxes.enable` | `true` | Enable checkboxes in markdown preview |
| `markdown-checkboxes.label` | `false` | Wrap rendered list items in a `<label>` element |
| `markdown-checkboxes.labelAfter` | `false` | Place the label after the checkbox (requires `label: true`) |

## Note on URI handler

The first time you click a checkbox in the preview, VS Code will show a prompt asking to allow this extension to handle URIs. Check **"Don't ask again"** to dismiss it permanently.

## Credits

- **Original extension:** [mjbvz/vscode-markdown-checkboxes](https://github.com/mjbvz/vscode-markdown-checkboxes) by [Matt Bierner](https://github.com/mjbvz) / Microsoft Corporation
- **Persistent toggle feature:** [PR #26](https://github.com/mjbvz/vscode-markdown-checkboxes/pull/26) by [mglst](https://github.com/mglst)
- **This fork:** Maintained for personal use by [Thomas Clague](https://github.com/thomasclague)

## License

MIT — see [LICENSE](LICENSE) for details. Original copyright belongs to Microsoft Corporation.
