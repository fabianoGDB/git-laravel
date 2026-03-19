const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

/**
 * Simply Component Library - Extension Principal
 * Kit de sobrevivência Laravel 10 para concursos/provas práticas
 */
function activate(context) {
    console.log('Simply Component Library v1.0.0 ativada!');

    // Comando: Abrir documentação interativa
    const openDocs = vscode.commands.registerCommand('simplyComponentLibrary.openDocs', () => {
        const panel = vscode.window.createWebviewPanel(
            'sclDocs',
            'SCL - Documentação',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        const docsPath = path.join(context.extensionPath, 'docs', 'index.html');

        if (fs.existsSync(docsPath)) {
            let html = fs.readFileSync(docsPath, 'utf8');
            panel.webview.html = html;
        } else {
            panel.webview.html = `
                <html><body style="font-family:sans-serif;padding:40px;color:#ccc;background:#1e1e1e;">
                    <h1>Simply Component Library</h1>
                    <p>Arquivo de documentação não encontrado.</p>
                    <p>Verifique se o arquivo <code>docs/index.html</code> existe na extensão.</p>
                </body></html>
            `;
        }

        // Receber mensagens do webview
        panel.webview.onDidReceiveMessage(message => {
            if (message.command === 'copyToClipboard') {
                vscode.env.clipboard.writeText(message.text);
                vscode.window.showInformationMessage('Código copiado!');
            }
        }, undefined, context.subscriptions);
    });

    context.subscriptions.push(openDocs);
}

function deactivate() {}

module.exports = { activate, deactivate };
