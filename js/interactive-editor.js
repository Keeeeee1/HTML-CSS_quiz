// インタラクティブエディタのJavaScript

// グローバル変数
let updateTimeout;
let currentTab = 'html';

// 初期化：ページ読み込み時にプレビューを表示
window.addEventListener('DOMContentLoaded', function() {
    updatePreview();
    setupEventListeners();
});

// タブ切り替え関数
function switchTab(tabName) {
    currentTab = tabName;

    // タブボタンのアクティブ状態を更新
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // エディタパネルの表示切り替え
    document.querySelectorAll('.editor-content').forEach(panel => {
        panel.classList.remove('active');
    });

    const targetPanel = document.getElementById(`${tabName}-panel`);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }

    // タブ切り替え時もプレビューを更新
    updatePreview();
}

// プレビュー更新関数（srcdoc使用）
function updatePreview() {
    const htmlEditor = document.getElementById('html-editor');
    const cssEditor = document.getElementById('css-editor');
    const preview = document.getElementById('preview-frame');
    const status = document.getElementById('update-status');

    // エディタが存在しない場合は終了
    if (!htmlEditor || !cssEditor || !preview) return;

    const htmlCode = htmlEditor.value;
    const cssCode = cssEditor.value;

    // 更新インジケータを表示
    if (status) {
        status.classList.add('show');
    }

    // HTMLとCSSを合成
    const fullHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * {
            box-sizing: border-box;
        }
        body {
            margin: 0;
            padding: 20px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background: white;
        }
        ${cssCode}
    </style>
</head>
<body>
    ${htmlCode}
</body>
</html>`;

    // srcdoc属性で即座に更新
    preview.srcdoc = fullHTML;

    // 更新インジケータを500ms後に非表示
    if (status) {
        setTimeout(() => {
            status.classList.remove('show');
        }, 500);
    }
}

// リアルタイム更新のスケジューリング（デバウンス付き）
function scheduleUpdate() {
    clearTimeout(updateTimeout);
    updateTimeout = setTimeout(updatePreview, 300); // 300msのデバウンス
}

// イベントリスナーの設定
function setupEventListeners() {
    const htmlEditor = document.getElementById('html-editor');
    const cssEditor = document.getElementById('css-editor');

    if (!htmlEditor || !cssEditor) return;

    // inputイベントでリアルタイム更新
    htmlEditor.addEventListener('input', scheduleUpdate);
    cssEditor.addEventListener('input', scheduleUpdate);

    // 特定のキー（Enter、Space、Delete等）では即座に更新
    const quickUpdateKeys = ['Enter', ' ', 'Delete', 'Backspace', '}', ';'];

    htmlEditor.addEventListener('keyup', function(e) {
        if (quickUpdateKeys.includes(e.key)) {
            clearTimeout(updateTimeout);
            updateTimeout = setTimeout(updatePreview, 100);
        }
    });

    cssEditor.addEventListener('keyup', function(e) {
        if (quickUpdateKeys.includes(e.key)) {
            clearTimeout(updateTimeout);
            updateTimeout = setTimeout(updatePreview, 100);
        }
    });

    // ペースト時は即座に更新
    htmlEditor.addEventListener('paste', () => {
        setTimeout(updatePreview, 50);
    });

    cssEditor.addEventListener('paste', () => {
        setTimeout(updatePreview, 50);
    });

    // タブボタンのイベントリスナー
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });
}