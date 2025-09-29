// メインページのレベルタブ切り替え
document.addEventListener('DOMContentLoaded', function() {
    // レベルタブの処理
    const levelTabs = document.querySelectorAll('.level-tab');
    const levelPanels = document.querySelectorAll('.level-panel');

    levelTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetLevel = this.getAttribute('data-level');

            // タブのアクティブ状態を切り替え
            levelTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // パネルの表示を切り替え
            levelPanels.forEach(panel => {
                if (panel.id === `level${targetLevel}`) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });

            // スムーズスクロール
            smoothScrollToElement('.level-content');
        });
    });

    // URLハッシュから初期表示を決定
    const hash = window.location.hash;
    if (hash) {
        const levelMatch = hash.match(/level(\d+)/);
        if (levelMatch) {
            const level = levelMatch[1];
            const targetTab = document.querySelector(`.level-tab[data-level="${level}"]`);
            if (targetTab) {
                targetTab.click();
            }
        }
    }
});

// スムーズスクロール関数
function smoothScrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        const offset = 100; // ヘッダーの高さ分のオフセット
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}