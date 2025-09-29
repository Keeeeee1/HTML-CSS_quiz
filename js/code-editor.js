// インタラクティブコードエディタ
class CodeEditor {
    constructor(container, initialHTML, initialCSS) {
        this.container = container;
        this.html = initialHTML || '';
        this.css = initialCSS || '';
        this.init();
    }

    init() {
        // エディタのHTMLを作成
        this.container.innerHTML = `
            <div class="code-editor-wrapper">
                <div class="editor-tabs">
                    <button class="tab-button active" data-tab="html">HTML</button>
                    <button class="tab-button" data-tab="css">CSS</button>
                    <button class="tab-button" data-tab="result">結果</button>
                </div>
                <div class="editor-panels">
                    <div class="editor-panel" id="html-panel">
                        <textarea class="code-input" id="html-input" placeholder="HTMLを入力...">${this.html}</textarea>
                    </div>
                    <div class="editor-panel hidden" id="css-panel">
                        <textarea class="code-input" id="css-input" placeholder="CSSを入力...">${this.css}</textarea>
                    </div>
                    <div class="editor-panel hidden" id="result-panel">
                        <iframe class="result-iframe" id="result-frame"></iframe>
                    </div>
                </div>
                <button class="run-button">実行</button>
            </div>
        `;

        this.setupEventListeners();
        this.updatePreview();
    }

    setupEventListeners() {
        // タブ切り替え
        const tabButtons = this.container.querySelectorAll('.tab-button');
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // 実行ボタン
        const runButton = this.container.querySelector('.run-button');
        runButton.addEventListener('click', () => {
            this.updatePreview();
        });

        // 自動更新（オプション）
        const htmlInput = this.container.querySelector('#html-input');
        const cssInput = this.container.querySelector('#css-input');

        let timeout;
        const autoUpdate = () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                this.updatePreview();
            }, 1000);
        };

        htmlInput.addEventListener('input', autoUpdate);
        cssInput.addEventListener('input', autoUpdate);
    }

    switchTab(tabName) {
        // タブボタンの状態を更新
        const tabButtons = this.container.querySelectorAll('.tab-button');
        tabButtons.forEach(button => {
            button.classList.toggle('active', button.dataset.tab === tabName);
        });

        // パネルの表示/非表示
        const panels = this.container.querySelectorAll('.editor-panel');
        panels.forEach(panel => {
            panel.classList.add('hidden');
        });

        const targetPanel = this.container.querySelector(`#${tabName}-panel`);
        if (targetPanel) {
            targetPanel.classList.remove('hidden');
        }

        // 結果タブの場合は自動更新
        if (tabName === 'result') {
            this.updatePreview();
        }
    }

    updatePreview() {
        const htmlInput = this.container.querySelector('#html-input');
        const cssInput = this.container.querySelector('#css-input');
        const iframe = this.container.querySelector('#result-frame');

        const html = htmlInput.value;
        const css = cssInput.value;

        const previewContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <style>
                    body {
                        margin: 0;
                        padding: 20px;
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                    }
                    ${css}
                </style>
            </head>
            <body>
                ${html}
            </body>
            </html>
        `;

        // iframeの内容を更新
        const blob = new Blob([previewContent], { type: 'text/html' });
        iframe.src = URL.createObjectURL(blob);
    }
}

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    const editors = document.querySelectorAll('.interactive-editor');
    editors.forEach(editor => {
        const htmlCode = editor.dataset.html || '';
        const cssCode = editor.dataset.css || '';
        new CodeEditor(editor, htmlCode, cssCode);
    });
});