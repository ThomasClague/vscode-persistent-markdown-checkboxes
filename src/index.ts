import { workspace, window, Uri, WorkspaceEdit, Position, Range } from 'vscode';
import type { ExtensionContext } from 'vscode';
import * as taskList from 'markdown-it-task-lists';
import type MarkdownIt from 'markdown-it';

function parseQuery(query: string): Map<string, string> {
    const map = new Map<string, string>();
    for (const pair of query.split('&')) {
        const idx = pair.indexOf('=');
        if (idx >= 0) {
            map.set(decodeURIComponent(pair.slice(0, idx)), decodeURIComponent(pair.slice(idx + 1)));
        }
    }
    return map;
}

export function activate(context: ExtensionContext) {
    context.subscriptions.push(
        window.registerUriHandler({
            handleUri(uri: Uri) {
                if (uri.path !== '/toggle') return;

                const params = parseQuery(uri.query);
                const line = parseInt(params.get('line') ?? '', 10);
                const checked = params.get('checked') === 'true';
                const resource = params.get('resource');

                if (isNaN(line) || !resource) return;

                toggleCheckbox(Uri.parse(resource), line, checked);
            }
        })
    );

    return {
        extendMarkdownIt(md: MarkdownIt) {
            return md.use(() => {
                const config = workspace.getConfiguration('markdown-checkboxes');
                return md.use(taskList, {
                    enabled: config.get('enable'),
                    label: config.get('label'),
                    labelAfter: config.get('labelAfter')
                });
            });
        }
    };
}

async function toggleCheckbox(resource: Uri, line: number, checked: boolean): Promise<void> {
    const document = await workspace.openTextDocument(resource);
    const lineText = document.lineAt(line).text;

    const unchecked = /^(\s*(?:[-*+]|\d+\.)\s+)\[ \]/;
    const checkedPat = /^(\s*(?:[-*+]|\d+\.)\s+)\[[xX]\]/;

    let newText: string;
    if (checked && unchecked.test(lineText)) {
        newText = lineText.replace(unchecked, '$1[x]');
    } else if (!checked && checkedPat.test(lineText)) {
        newText = lineText.replace(checkedPat, '$1[ ]');
    } else {
        return;
    }

    const edit = new WorkspaceEdit();
    edit.replace(resource, new Range(new Position(line, 0), new Position(line, lineText.length)), newText);
    await workspace.applyEdit(edit);
}
